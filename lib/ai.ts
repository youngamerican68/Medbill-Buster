/**
 * AI Abstraction Layer
 *
 * This module provides a clean interface for all AI/LLM operations.
 * Currently uses mock implementations for MVP.
 *
 * IMPORTANT: The LLM is used ONLY for:
 * 1. Parsing unstructured text (OCR output) into structured JSON
 * 2. Polishing human-readable text (letters, scripts)
 *
 * The LLM must NEVER:
 * - Perform calculations
 * - Make up numbers
 * - Provide legal or medical advice
 *
 * All numbers and analysis come from our backend code (analyzeBill.ts)
 */

import type { BillAnalysisResult } from './types/database';

/**
 * Parsed bill structure returned by OCR + LLM parsing
 */
export interface ParsedBill {
  providerName?: string;
  serviceDate?: string; // YYYY-MM-DD format
  lineItems: {
    description: string;
    code?: string; // CPT/HCPCS code if detected
    amount?: number;
  }[];
}

/**
 * Negotiation content structure for the packet
 */
export interface NegotiationContent {
  coverSummary: string;
  letterBody: string;
  phoneScript: string;
}

/**
 * OCR and parse a medical bill image/PDF
 *
 * CURRENT IMPLEMENTATION: Mock that returns sample data
 *
 * TODO: Replace with real implementation following these steps:
 *
 * 1. OCR the image/PDF:
 *    - Option A: Use Tesseract.js for local OCR
 *    - Option B: Use cloud OCR (Google Vision, AWS Textract, Azure Computer Vision)
 *    - Option C: Use a vision-capable LLM (GPT-4 Vision, Claude with vision)
 *
 * 2. Parse the OCR text with an LLM to extract structured data:
 *
 * EXAMPLE PROMPT FOR LLM PARSING:
 * ```
 * You are a medical bill parsing assistant.
 * Input: raw text from OCR of a US hospital or clinic bill.
 * Output: strict JSON with this schema (no extra keys, no comments):
 *
 * {
 *   "providerName": "string or null",
 *   "serviceDate": "YYYY-MM-DD or null",
 *   "lineItems": [
 *     {
 *       "description": "string",
 *       "code": "CPT/HCPCS code if detectable, else null",
 *       "amount": "number if detectable, else null"
 *     }
 *   ]
 * }
 *
 * Rules:
 * - Infer codes only if reasonably confident; otherwise leave null
 * - Do not invent monetary values; only use numbers present in the text
 * - If multiple totals appear, prioritize itemized charges over summary totals
 * - Common code formats: CPT (5 digits), HCPCS (letter + 4 digits)
 * - Look for sections like "Itemized Charges", "Services", "Procedures"
 * - Patient charges may be labeled as "Amount", "Charge", "Billed", etc.
 * ```
 *
 * INTEGRATION EXAMPLE (commented out):
 *
 * // For vision-capable LLM (e.g., Claude, GPT-4V):
 * // const response = await anthropic.messages.create({
 * //   model: "claude-3-5-sonnet-20241022",
 * //   max_tokens: 4096,
 * //   messages: [{
 * //     role: "user",
 * //     content: [
 * //       {
 * //         type: "image",
 * //         source: {
 * //           type: "url",
 * //           url: fileUrl
 * //         }
 * //       },
 * //       {
 * //         type: "text",
 * //         text: PARSING_PROMPT
 * //       }
 * //     ]
 * //   }]
 * // });
 * // return JSON.parse(response.content[0].text);
 *
 * // For text-only LLM after OCR:
 * // const ocrText = await performOCR(fileUrl);
 * // const response = await openai.chat.completions.create({
 * //   model: "gpt-4",
 * //   response_format: { type: "json_object" },
 * //   messages: [
 * //     { role: "system", content: PARSING_SYSTEM_PROMPT },
 * //     { role: "user", content: ocrText }
 * //   ]
 * // });
 * // return JSON.parse(response.choices[0].message.content);
 *
 * @param fileUrl - URL or path to the bill image/PDF
 * @returns Parsed bill data
 */
export async function ocrAndParseBill(fileUrl: string): Promise<ParsedBill> {
  // TODO: Replace this mock implementation with real OCR + LLM parsing

  console.log(`[MOCK] Parsing bill from: ${fileUrl}`);

  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Return mock data for testing
  // In real implementation, this would come from OCR + LLM
  return {
    providerName: 'General Hospital Medical Center',
    serviceDate: '2024-01-15',
    lineItems: [
      {
        description: 'Emergency Room Visit - Level 4',
        code: '99284',
        amount: 1250.0,
      },
      {
        description: 'CT Scan - Head without contrast',
        code: '70450',
        amount: 2800.0,
      },
      {
        description: 'Laboratory - Complete Blood Count',
        code: '85025',
        amount: 185.0,
      },
      {
        description: 'X-Ray - Chest, 2 views',
        code: '71046',
        amount: 420.0,
      },
      {
        description: 'IV Administration',
        code: '96374',
        amount: 325.0,
      },
    ],
  };
}

/**
 * Generate negotiation content (letter, script, summary)
 *
 * CURRENT IMPLEMENTATION: Template-based generation
 *
 * TODO: Replace with LLM-powered generation for more natural, personalized text
 *
 * EXAMPLE PROMPT FOR LLM CONTENT GENERATION:
 * ```
 * You are helping a patient draft a polite, firm letter and phone script to
 * negotiate a medical bill with their healthcare provider.
 *
 * You will receive a JSON object called FACTS with:
 * - providerName (optional)
 * - totalBilled
 * - estimatedFairMin
 * - estimatedFairMax
 * - estimatedOvercharge
 * - flaggedItems: list of { description, code, amount, medicareAllowedAmount, overchargeRatio }
 *
 * Your job is to generate three text fields:
 *
 * 1. coverSummary: Short 2-3 paragraph natural-language summary of the situation,
 *    using exact numbers as provided. Explain that charges appear higher than
 *    typical rates and that the patient is requesting a review.
 *
 * 2. letterBody: A respectful letter draft to the billing department where the patient:
 *    - Briefly introduces themselves
 *    - References specific overcharged items (pick top 2-3)
 *    - Cites that charges appear significantly higher than Medicare reference rates
 *    - Requests a reduction into a fair range or access to financial assistance
 *    - Thanks them for their consideration
 *
 * 3. phoneScript: A word-for-word script the patient can read when calling.
 *    Should be conversational but structured. Include:
 *    - Introduction
 *    - Statement of concern about charges
 *    - Request for billing review
 *    - Ask about financial assistance or payment plans
 *
 * CRITICAL RULES:
 * - Do NOT invent any codes, amounts, or percentages
 * - You may restate numbers given in FACTS, but NEVER change them
 * - If values in FACTS are null/missing, avoid referencing them
 * - Do not provide legal or medical advice
 * - This is just a draft the patient can edit
 * - Use a respectful, professional tone
 * - Assume the patient is uninsured or underinsured (common case)
 * ```
 *
 * INTEGRATION EXAMPLE (commented out):
 *
 * // const facts = {
 * //   providerName: analysis.providerName,
 * //   totalBilled: analysis.totalBilled,
 * //   estimatedFairMin: analysis.estimatedFairMin,
 * //   estimatedFairMax: analysis.estimatedFairMax,
 * //   estimatedOvercharge: analysis.estimatedOvercharge,
 * //   flaggedItems: analysis.flaggedItems.slice(0, 5) // Top 5
 * // };
 * //
 * // const response = await anthropic.messages.create({
 * //   model: "claude-3-5-sonnet-20241022",
 * //   max_tokens: 4096,
 * //   messages: [{
 * //     role: "user",
 * //     content: `${NEGOTIATION_PROMPT}\n\nFACTS:\n${JSON.stringify(facts, null, 2)}`
 * //   }]
 * // });
 * //
 * // return JSON.parse(response.content[0].text);
 *
 * @param args - Analysis results and bill metadata
 * @returns Negotiation content (summary, letter, script)
 */
export async function generateNegotiationContent(args: {
  analysis: BillAnalysisResult;
  providerName?: string;
}): Promise<NegotiationContent> {
  // TODO: Replace this with LLM-powered generation
  // For MVP, using simple template-based generation

  const { analysis, providerName } = args;

  console.log('[MOCK] Generating negotiation content...');

  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  // Format currency helper
  const fmt = (amount: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);

  // Get top flagged items
  const topFlagged = analysis.flaggedItems.slice(0, 3);

  // Generate cover summary
  const coverSummary = `
This negotiation packet analyzes your medical bill totaling ${fmt(analysis.totalBilled)}.

Based on Medicare reference rates and typical commercial insurance allowances, we estimate that a fair price range for these services would be between ${fmt(analysis.estimatedFairMin)} and ${fmt(analysis.estimatedFairMax)}.

We identified approximately ${fmt(analysis.estimatedOvercharge)} in potential overcharges - charges that exceed what would typically be considered reasonable based on industry benchmarks. This packet includes a draft letter and phone script you can use to request a billing review and negotiate a fair reduction.
  `.trim();

  // Generate letter body
  const letterBody = `
Dear Billing Department${providerName ? ` at ${providerName}` : ''},

I am writing to request a review of my recent medical bill dated [DATE]. I received services totaling ${fmt(analysis.totalBilled)}, and I am concerned that some of the charges may be higher than typical rates for these services.

Specifically, I noticed the following charges that appear significantly elevated compared to Medicare reference rates and typical commercial insurance allowances:

${topFlagged
  .map(
    (item, idx) =>
      `${idx + 1}. ${item.description}${item.code ? ` (Code: ${item.code})` : ''} - Billed at ${fmt(item.amount)}${item.medicareAllowedAmount ? `, which is approximately ${item.overchargeRatio?.toFixed(1)}× the Medicare allowed amount of ${fmt(item.medicareAllowedAmount)}` : ''}`
  )
  .join('\n\n')}

Based on my research, a fair price range for the services I received would be approximately ${fmt(analysis.estimatedFairMin)} to ${fmt(analysis.estimatedFairMax)}.

I am committed to paying a fair amount for the excellent care I received. However, I am [uninsured/underinsured] and would greatly appreciate your help in:

1. Reviewing these charges for accuracy
2. Applying any available discounts for self-pay patients
3. Reducing charges to align with typical commercial insurance rates
4. Providing information about financial assistance programs or payment plans

I value the care I received and want to resolve this matter fairly. Please contact me at your earliest convenience to discuss options.

Thank you for your time and consideration.

Sincerely,
[Your Name]
[Your Contact Information]
  `.trim();

  // Generate phone script
  const phoneScript = `
PHONE SCRIPT FOR BILLING DEPARTMENT

[When they answer]
"Hi, my name is [YOUR NAME], and I'm calling about a recent bill I received. The account number is [ACCOUNT NUMBER]. May I speak with someone who can help me review the charges?"

[When connected to billing]
"Thank you for taking my call. I received a bill totaling ${fmt(analysis.totalBilled)} for services on [DATE], and I have some concerns about the charges that I'd like to discuss."

"I've done some research comparing these charges to Medicare rates and typical insurance allowances, and it appears that several items are significantly higher than average. For example:"

${topFlagged
  .slice(0, 2)
  .map(
    (item) =>
      `"- ${item.description} was billed at ${fmt(item.amount)}${item.medicareAllowedAmount && item.overchargeRatio ? `, which is about ${item.overchargeRatio.toFixed(1)} times the Medicare rate of ${fmt(item.medicareAllowedAmount)}` : ''}"`
  )
  .join('\n\n')}

"I'm [uninsured/underinsured] and paying out of pocket. Based on my research, a fair price for these services would be in the range of ${fmt(analysis.estimatedFairMin)} to ${fmt(analysis.estimatedFairMax)}."

"Could we discuss options for reducing this bill to a fair amount? I'm also interested in learning about:"
- Any self-pay discounts you offer
- Financial assistance programs
- Payment plan options

"I received excellent care and want to pay a fair amount. Can you help me with this?"

[Listen to their response and be prepared to:]
- Provide specific charge details if asked
- Ask for a supervisor if needed
- Request a formal billing review
- Get a follow-up timeline in writing

[Before ending the call]
"Thank you for your help. Can I get your name and a direct number to follow up? And could you send me a summary of what we discussed in writing?"

[Make notes:]
- Date and time of call: _______________
- Person you spoke with: _______________
- Direct callback number: _______________
- Next steps agreed upon: _______________
- Follow-up date: _______________
  `.trim();

  return {
    coverSummary,
    letterBody,
    phoneScript,
  };
}

/**
 * Future: Add more AI-powered features
 *
 * Potential enhancements:
 * - Translate packet to different languages
 * - Adjust tone based on provider type (hospital vs. clinic)
 * - Generate follow-up letter templates
 * - Analyze provider response letters
 */
