/**
 * Packet Generator Module
 *
 * Generates PDF negotiation packets from analysis results.
 * For MVP, we'll use a simple HTML-to-PDF approach.
 *
 * TODO: In production, consider using:
 * - Puppeteer (headless Chrome)
 * - jsPDF
 * - PDFKit
 * - Or a dedicated PDF generation service
 */

import { getBill, getLineItems, createPacket, updateBill } from './db';
import { getAnalysisSummary } from './analyzeBill';
import { generateNegotiationContent } from './ai';
import type { PacketSummary } from './types/database';

/**
 * Generate a complete negotiation packet for a paid bill
 *
 * Steps:
 * 1. Load bill and analysis data
 * 2. Generate negotiation content (letter, script)
 * 3. Create PDF from HTML
 * 4. Upload PDF to storage
 * 5. Create packet record in DB
 * 6. Update bill status
 *
 * @param billId - UUID of the bill
 * @returns Path to generated PDF
 */
export async function generatePacketForBill(billId: string): Promise<string> {
  console.log(`Generating packet for bill ${billId}...`);

  // 1. Load bill and analysis
  const bill = await getBill(billId);
  if (!bill) {
    throw new Error('Bill not found');
  }

  if (bill.status !== 'paid') {
    throw new Error('Bill must be paid before generating packet');
  }

  const analysis = await getAnalysisSummary(billId);
  if (!analysis) {
    throw new Error('Bill has not been analyzed yet');
  }

  // 2. Generate negotiation content
  const content = await generateNegotiationContent({
    analysis,
    providerName: bill.provider_name || undefined,
  });

  // 3. Create packet summary JSON
  const summaryJson: PacketSummary = {
    coverSummary: content.coverSummary,
    letterBody: content.letterBody,
    phoneScript: content.phoneScript,
    analysis: {
      totalBilled: analysis.totalBilled,
      estimatedFairMin: analysis.estimatedFairMin,
      estimatedFairMax: analysis.estimatedFairMax,
      estimatedOvercharge: analysis.estimatedOvercharge,
      flaggedItemsCount: analysis.flaggedItems.length,
    },
    flaggedItems: analysis.flaggedItems.map((item) => ({
      description: item.description,
      code: item.code,
      amount: item.amount,
      medicareAllowedAmount: item.medicareAllowedAmount,
      overchargeRatio: item.overchargeRatio,
    })),
  };

  // 4. Generate PDF
  // TODO: Implement actual PDF generation
  // For MVP, we'll just create a placeholder path
  const pdfPath = `packets/${billId}/negotiation-packet.pdf`;

  // TODO: Replace with actual PDF generation
  // Example with Puppeteer:
  // const browser = await puppeteer.launch();
  // const page = await browser.newPage();
  // await page.setContent(generatePacketHTML(summaryJson));
  // const pdfBuffer = await page.pdf({ format: 'A4' });
  // await browser.close();
  // await uploadFile('packets', pdfPath, pdfBuffer);

  console.log('[MOCK] PDF generation - in production, would generate actual PDF here');

  // 5. Create packet record
  const packet = await createPacket(billId, pdfPath, summaryJson);

  // 6. Update bill status
  await updateBill(billId, { status: 'packet_generated' });

  console.log(`✓ Packet generated: ${packet.id}`);

  return pdfPath;
}

/**
 * Generate HTML for the packet
 * This HTML will be converted to PDF
 *
 * TODO: Implement actual HTML template
 * Consider using a template engine like Handlebars or EJS
 */
export function generatePacketHTML(summary: PacketSummary): string {
  const fmt = (amount: number) =>
    new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);

  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <title>MedBill Buster - Negotiation Packet</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      line-height: 1.6;
      color: #333;
      max-width: 800px;
      margin: 0 auto;
      padding: 20px;
    }
    h1 {
      color: #2563eb;
      border-bottom: 3px solid #2563eb;
      padding-bottom: 10px;
    }
    h2 {
      color: #1e40af;
      margin-top: 30px;
    }
    .summary-box {
      background: #eff6ff;
      border: 2px solid #2563eb;
      padding: 20px;
      border-radius: 8px;
      margin: 20px 0;
    }
    .metric {
      margin: 10px 0;
      font-size: 18px;
    }
    .metric strong {
      color: #1e40af;
    }
    .flagged-items {
      background: #fef2f2;
      border: 1px solid #dc2626;
      padding: 15px;
      border-radius: 6px;
      margin: 15px 0;
    }
    .letter, .script {
      background: #f9fafb;
      border: 1px solid #d1d5db;
      padding: 20px;
      border-radius: 6px;
      white-space: pre-wrap;
      font-family: 'Courier New', monospace;
      margin: 15px 0;
    }
    .disclaimer {
      background: #fef3c7;
      border: 2px solid #f59e0b;
      padding: 15px;
      border-radius: 6px;
      margin: 30px 0;
      font-size: 14px;
    }
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 15px 0;
    }
    th, td {
      border: 1px solid #d1d5db;
      padding: 10px;
      text-align: left;
    }
    th {
      background: #f3f4f6;
      font-weight: bold;
    }
    .page-break {
      page-break-after: always;
    }
  </style>
</head>
<body>
  <h1>MedBill Buster - Medical Bill Negotiation Packet</h1>

  <div class="disclaimer">
    <strong>⚠️ Important Disclaimer:</strong> This packet is provided for informational purposes only
    and does not constitute legal, medical, or financial advice. All content is generated based on
    publicly available Medicare reference data. Please review and edit all materials before use,
    and consult with qualified professionals as needed.
  </div>

  <div class="summary-box">
    <h2>Executive Summary</h2>
    <p>${summary.coverSummary}</p>

    <div class="metric">
      <strong>Total Billed:</strong> ${fmt(summary.analysis.totalBilled)}
    </div>
    <div class="metric">
      <strong>Estimated Fair Range:</strong> ${fmt(summary.analysis.estimatedFairMin)} - ${fmt(summary.analysis.estimatedFairMax)}
    </div>
    <div class="metric">
      <strong>Potential Overcharges:</strong> ${fmt(summary.analysis.estimatedOvercharge)}
    </div>
    <div class="metric">
      <strong>Flagged Items:</strong> ${summary.analysis.flaggedItemsCount}
    </div>
  </div>

  ${
    summary.flaggedItems.length > 0
      ? `
  <div class="flagged-items">
    <h3>Top Overcharged Items</h3>
    <table>
      <thead>
        <tr>
          <th>Description</th>
          <th>Code</th>
          <th>Billed</th>
          <th>Medicare Rate</th>
          <th>Ratio</th>
        </tr>
      </thead>
      <tbody>
        ${summary.flaggedItems
          .slice(0, 10)
          .map(
            (item) => `
          <tr>
            <td>${item.description}</td>
            <td>${item.code || 'N/A'}</td>
            <td>${fmt(item.amount)}</td>
            <td>${item.medicareAllowedAmount ? fmt(item.medicareAllowedAmount) : 'N/A'}</td>
            <td>${item.overchargeRatio ? item.overchargeRatio.toFixed(1) + 'x' : 'N/A'}</td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  </div>
  `
      : ''
  }

  <div class="page-break"></div>

  <h2>Draft Negotiation Letter</h2>
  <p><em>Review and customize this letter before sending to your provider:</em></p>
  <div class="letter">${summary.letterBody}</div>

  <div class="page-break"></div>

  <h2>Phone Call Script</h2>
  <p><em>Use this as a guide when calling the billing department:</em></p>
  <div class="script">${summary.phoneScript}</div>

  <div class="page-break"></div>

  <h2>Next Steps</h2>
  <ol>
    <li><strong>Review this packet carefully.</strong> Make sure all numbers and details are correct.</li>
    <li><strong>Customize the letter.</strong> Add your personal details, account number, and service dates.</li>
    <li><strong>Send the letter.</strong> Mail it certified with return receipt, or deliver in person.</li>
    <li><strong>Follow up with a phone call.</strong> Use the script 3-5 business days after sending the letter.</li>
    <li><strong>Document everything.</strong> Keep copies of all correspondence and notes from phone calls.</li>
    <li><strong>Be persistent but polite.</strong> Billing negotiations can take time.</li>
    <li><strong>Know your rights.</strong> Research your state's consumer protection laws.</li>
    <li><strong>Consider professional help.</strong> If needed, consult a medical billing advocate or attorney.</li>
  </ol>

  <div class="disclaimer">
    <strong>Generated by MedBill Buster</strong><br>
    This is a draft template. All content should be reviewed and customized before use.
    We are not a law firm and do not provide legal advice.
    Always consult qualified professionals for legal or medical guidance.
  </div>
</body>
</html>
  `.trim();
}
