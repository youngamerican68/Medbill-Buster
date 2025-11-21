/**
 * How It Works Page
 *
 * Detailed explanation of the MedBill Buster process
 */

import Link from 'next/link';

export default function HowItWorksPage() {
  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">How It Works</h1>

        <div className="prose prose-lg max-w-none">
          <p className="text-xl text-gray-600 mb-8">
            MedBill Buster helps you understand and negotiate your medical bills
            using a simple, transparent 4-step process.
          </p>

          {/* Step 1 */}
          <div className="mb-12">
            <div className="flex items-center mb-4">
              <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl font-bold text-primary-600">1</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 m-0">
                Upload Your Bill
              </h2>
            </div>
            <div className="ml-16">
              <p className="text-gray-600">
                Start by uploading a PDF or image of your medical bill. We
                accept bills from hospitals, clinics, urgent care centers, and
                other healthcare providers.
              </p>
              <p className="text-gray-600">
                Our AI-powered system will automatically extract:
              </p>
              <ul className="text-gray-600">
                <li>Provider name and contact information</li>
                <li>Service date</li>
                <li>Individual line items (procedures, tests, medications)</li>
                <li>Billing codes (CPT, HCPCS)</li>
                <li>Charged amounts</li>
              </ul>
            </div>
          </div>

          {/* Step 2 */}
          <div className="mb-12">
            <div className="flex items-center mb-4">
              <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl font-bold text-primary-600">2</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 m-0">
                Review & Edit Line Items
              </h2>
            </div>
            <div className="ml-16">
              <p className="text-gray-600">
                You'll see all extracted line items in an editable table. This
                step is important because:
              </p>
              <ul className="text-gray-600">
                <li>OCR isn't perfect - you can fix any mistakes</li>
                <li>You can add missing items</li>
                <li>You can remove items you didn't receive</li>
                <li>You can correct billing codes if needed</li>
              </ul>
              <p className="text-gray-600">
                Take your time here - accurate data leads to better analysis.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="mb-12">
            <div className="flex items-center mb-4">
              <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl font-bold text-primary-600">3</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 m-0">
                See Your Analysis Preview
              </h2>
            </div>
            <div className="ml-16">
              <p className="text-gray-600">
                Once you've confirmed your line items, our system analyzes each
                charge by:
              </p>
              <ul className="text-gray-600">
                <li>
                  Looking up Medicare allowed amounts for each billing code
                </li>
                <li>Calculating how much you were charged vs. the reference</li>
                <li>Identifying items that are significantly overpriced</li>
                <li>
                  Estimating a "fair range" based on typical commercial rates
                </li>
              </ul>
              <p className="text-gray-600">
                You'll see a high-level preview showing:
              </p>
              <ul className="text-gray-600">
                <li>Total amount billed</li>
                <li>Estimated fair pricing range</li>
                <li>Approximate potential overcharges</li>
                <li>2-3 examples of flagged items</li>
              </ul>
              <p className="text-gray-600 font-semibold">
                Note: The full itemized breakdown is only available after
                payment.
              </p>
            </div>
          </div>

          {/* Step 4 */}
          <div className="mb-12">
            <div className="flex items-center mb-4">
              <div className="bg-primary-100 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                <span className="text-xl font-bold text-primary-600">4</span>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 m-0">
                Get Your Negotiation Packet
              </h2>
            </div>
            <div className="ml-16">
              <p className="text-gray-600">
                Pay $99 (one-time fee) and instantly receive a complete PDF
                packet containing:
              </p>

              <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
                📊 Detailed Analysis
              </h3>
              <ul className="text-gray-600">
                <li>Line-by-line comparison of your charges</li>
                <li>Medicare reference rates for each item</li>
                <li>Overcharge ratios (e.g., "4.2x Medicare rate")</li>
                <li>Clear identification of problematic charges</li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
                ✉️ Draft Negotiation Letter
              </h3>
              <ul className="text-gray-600">
                <li>Professional, respectful template</li>
                <li>References specific overcharged items from your bill</li>
                <li>Requests billing review and reduction</li>
                <li>
                  Mentions financial assistance and payment plan options
                </li>
                <li>Ready to customize with your details</li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-900 mt-6 mb-2">
                📞 Phone Call Script
              </h3>
              <ul className="text-gray-600">
                <li>Word-for-word script for calling billing department</li>
                <li>Key talking points and numbers to reference</li>
                <li>Questions to ask about discounts and assistance</li>
                <li>Tips for staying polite but firm</li>
                <li>Space to take notes during the call</li>
              </ul>
            </div>
          </div>

          {/* What Happens Next */}
          <div className="bg-blue-50 border-l-4 border-primary-600 p-6 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              What Happens After You Download Your Packet?
            </h2>
            <ol className="text-gray-600 space-y-2">
              <li>
                <strong>1. Review everything carefully.</strong> Make sure all
                numbers and details match your bill.
              </li>
              <li>
                <strong>2. Customize the letter.</strong> Add your name,
                account number, contact info, and any personal details.
              </li>
              <li>
                <strong>3. Send the letter.</strong> Mail it certified with
                return receipt, or hand-deliver to the billing office.
              </li>
              <li>
                <strong>4. Follow up with a phone call.</strong> Use the script
                3-5 business days after they receive your letter.
              </li>
              <li>
                <strong>5. Document everything.</strong> Keep copies of all
                correspondence and detailed notes from phone calls.
              </li>
              <li>
                <strong>6. Be patient and persistent.</strong> Negotiations can
                take time. Stay polite but firm.
              </li>
            </ol>
          </div>

          {/* Important Notes */}
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Important to Know
            </h2>
            <ul className="text-gray-600 space-y-2">
              <li>
                <strong>Not Legal Advice:</strong> We provide tools and
                information, not legal representation. Consult an attorney for
                legal advice.
              </li>
              <li>
                <strong>Not Guaranteed Results:</strong> We can't guarantee your
                provider will reduce your bill. Success depends on their
                policies and your situation.
              </li>
              <li>
                <strong>You Do The Negotiating:</strong> We don't contact your
                provider on your behalf. You own the process.
              </li>
              <li>
                <strong>Medicare Rates Are References Only:</strong> Hospitals
                aren't required to charge Medicare rates. We use them as
                reasonable benchmarks.
              </li>
              <li>
                <strong>Review Everything:</strong> Always review and edit all
                drafts before sending. Make them your own.
              </li>
            </ul>
          </div>

          {/* CTA */}
          <div className="text-center mt-12">
            <Link
              href="/upload"
              className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors inline-block"
            >
              Upload Your Bill Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
