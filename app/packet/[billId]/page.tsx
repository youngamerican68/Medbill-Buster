/**
 * Packet Download Page
 *
 * Shows negotiation packet content and provides PDF download
 */

import { getBill, getPacketByBillId } from '@/lib/db';
import { redirect } from 'next/navigation';
import { formatCurrency } from '@/lib/analyzeBill';
import { DisclaimerBanner } from '@/components/DisclaimerBanner';

interface PacketPageProps {
  params: {
    billId: string;
  };
}

export default async function PacketPage({ params }: PacketPageProps) {
  const { billId } = params;

  const bill = await getBill(billId);

  if (!bill) {
    redirect('/upload');
  }

  // Must be paid
  if (bill.status !== 'paid' && bill.status !== 'packet_generated') {
    redirect(`/analysis/${billId}`);
  }

  const packet = await getPacketByBillId(billId);

  if (!packet || !packet.summary_json) {
    // Packet not generated yet - show loading state
    return (
      <div className="bg-gray-50 min-h-screen py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-primary-600 mx-auto mb-4"></div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              Generating Your Packet
            </h2>
            <p className="text-gray-600">
              This will take just a moment. Please don't close this page.
            </p>
          </div>
        </div>
      </div>
    );
  }

  const summary = packet.summary_json;

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <svg
              className="w-8 h-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Your Packet is Ready!
          </h1>
          <p className="text-lg text-gray-600">
            Download your complete negotiation packet below
          </p>
        </div>

        {/* Download Button */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8 text-center">
          <a
            href={`/api/packets/${billId}/download`}
            download
            className="inline-block bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
          >
            Download PDF Packet
          </a>
          <p className="text-sm text-gray-500 mt-3">
            We've also emailed this to you for safekeeping
          </p>
        </div>

        <DisclaimerBanner />

        {/* Summary Section */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8 mt-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Executive Summary
          </h2>
          <div className="prose prose-lg max-w-none text-gray-700 whitespace-pre-wrap">
            {summary.coverSummary}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 p-4 bg-gray-50 rounded-lg">
            <div>
              <div className="text-sm text-gray-500">Total Billed</div>
              <div className="text-xl font-bold text-gray-900">
                {formatCurrency(summary.analysis.totalBilled)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Fair Range</div>
              <div className="text-xl font-bold text-green-600">
                {formatCurrency(summary.analysis.estimatedFairMin)} -{' '}
                {formatCurrency(summary.analysis.estimatedFairMax)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Overcharges</div>
              <div className="text-xl font-bold text-yellow-600">
                {formatCurrency(summary.analysis.estimatedOvercharge)}
              </div>
            </div>
            <div>
              <div className="text-sm text-gray-500">Flagged Items</div>
              <div className="text-xl font-bold text-red-600">
                {summary.analysis.flaggedItemsCount}
              </div>
            </div>
          </div>
        </div>

        {/* Letter Preview */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Draft Negotiation Letter
          </h2>
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <div className="font-mono text-sm text-gray-700 whitespace-pre-wrap">
              {summary.letterBody}
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-3">
            Customize this letter with your details before sending to your
            provider's billing department.
          </p>
        </div>

        {/* Script Preview */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Phone Call Script
          </h2>
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <div className="font-mono text-sm text-gray-700 whitespace-pre-wrap">
              {summary.phoneScript}
            </div>
          </div>
          <p className="text-sm text-gray-600 mt-3">
            Use this script when calling your provider's billing department.
            Practice it a few times before calling.
          </p>
        </div>

        {/* Next Steps */}
        <div className="bg-primary-50 rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Next Steps</h2>
          <ol className="space-y-3 text-gray-700">
            <li className="flex items-start">
              <span className="font-bold text-primary-600 mr-3">1.</span>
              <span>
                <strong>Download and review</strong> your complete packet PDF
                carefully. Make sure all numbers match your bill.
              </span>
            </li>
            <li className="flex items-start">
              <span className="font-bold text-primary-600 mr-3">2.</span>
              <span>
                <strong>Customize the letter</strong> with your personal
                information, account number, and any additional details.
              </span>
            </li>
            <li className="flex items-start">
              <span className="font-bold text-primary-600 mr-3">3.</span>
              <span>
                <strong>Send the letter</strong> via certified mail with return
                receipt, or hand-deliver to the billing office.
              </span>
            </li>
            <li className="flex items-start">
              <span className="font-bold text-primary-600 mr-3">4.</span>
              <span>
                <strong>Follow up with a phone call</strong> 3-5 business days
                after they receive your letter. Use the script as a guide.
              </span>
            </li>
            <li className="flex items-start">
              <span className="font-bold text-primary-600 mr-3">5.</span>
              <span>
                <strong>Document everything.</strong> Keep copies of all
                correspondence and detailed notes from phone calls.
              </span>
            </li>
            <li className="flex items-start">
              <span className="font-bold text-primary-600 mr-3">6.</span>
              <span>
                <strong>Be patient and persistent.</strong> Bill negotiations
                can take several weeks. Stay polite but firm.
              </span>
            </li>
          </ol>
        </div>

        {/* Tips */}
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
          <h3 className="font-semibold text-gray-900 mb-2">
            Tips for Success
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>• Be polite and respectful in all communications</li>
            <li>• Keep emotion out of it - stick to facts and numbers</li>
            <li>• Ask about financial assistance programs</li>
            <li>• Request itemized bills if you don't have one already</li>
            <li>• Consider consulting a medical billing advocate if needed</li>
            <li>• Don't ignore the bill - engage with billing staff</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
