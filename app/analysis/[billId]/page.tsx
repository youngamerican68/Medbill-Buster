/**
 * Analysis Page
 *
 * Shows pre-payment preview of bill analysis with paywall CTA
 */

import { getBill } from '@/lib/db';
import { getAnalysisSummary, formatCurrency, generateTeaserBullets } from '@/lib/analyzeBill';
import { redirect } from 'next/navigation';
import { PaymentButton } from './PaymentButton';

interface AnalysisPageProps {
  params: {
    billId: string;
  };
}

export default async function AnalysisPage({ params }: AnalysisPageProps) {
  const { billId } = params;

  const bill = await getBill(billId);

  if (!bill) {
    redirect('/upload');
  }

  // If already paid, redirect to packet
  if (bill.status === 'paid' || bill.status === 'packet_generated') {
    redirect(`/packet/${billId}`);
  }

  // If not analyzed yet, redirect back to review
  if (bill.status !== 'analyzed' && bill.status !== 'payment_pending') {
    redirect(`/review/${billId}`);
  }

  const analysis = await getAnalysisSummary(billId);

  if (!analysis) {
    redirect(`/review/${billId}`);
  }

  const teaserBullets = generateTeaserBullets(analysis);

  return (
    <div className="bg-gradient-to-b from-gray-50 to-white min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Your Bill Analysis
          </h1>
          <p className="text-lg text-gray-600">
            We've found potential savings on your medical bill
          </p>
        </div>

        {/* Boss Fight Style Summary */}
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          {/* Header Bar */}
          <div className="bg-gradient-to-r from-red-600 to-red-700 px-8 py-4">
            <div className="flex items-center justify-between text-white">
              <div className="text-sm font-medium uppercase tracking-wide">
                Your Bill
              </div>
              <div className="text-sm font-medium uppercase tracking-wide">
                vs Fair Price
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="p-8">
            {/* Total Billed */}
            <div className="mb-8">
              <div className="text-sm text-gray-500 mb-2">Total Billed</div>
              <div className="text-5xl font-bold text-red-600">
                {formatCurrency(analysis.totalBilled)}
              </div>
            </div>

            {/* Estimated Fair Range */}
            <div className="mb-8">
              <div className="text-sm text-gray-500 mb-2">
                Estimated Fair Price Range
              </div>
              <div className="text-3xl font-bold text-green-600">
                {formatCurrency(analysis.estimatedFairMin)} -{' '}
                {formatCurrency(analysis.estimatedFairMax)}
              </div>
              <p className="text-sm text-gray-600 mt-2">
                Based on Medicare reference rates and typical commercial insurance allowances
              </p>
            </div>

            {/* Potential Overcharge */}
            {analysis.estimatedOvercharge > 0 && (
              <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 rounded-r-lg">
                <div className="flex items-start">
                  <svg
                    className="h-6 w-6 text-yellow-400 mr-3 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                    />
                  </svg>
                  <div>
                    <div className="text-sm text-gray-700 mb-1">
                      Potential Overcharges Identified
                    </div>
                    <div className="text-3xl font-bold text-yellow-700">
                      ~{formatCurrency(analysis.estimatedOvercharge)}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Teaser Findings */}
        <div className="bg-white rounded-lg shadow-sm p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What We Found
          </h2>
          <ul className="space-y-3">
            {teaserBullets.map((bullet, index) => (
              <li key={index} className="flex items-start">
                <svg
                  className="h-6 w-6 text-primary-600 mr-3 flex-shrink-0 mt-0.5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span className="text-gray-700">{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Teaser Lock */}
          <div className="mt-6 p-4 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg text-center">
            <svg
              className="h-8 w-8 text-gray-400 mx-auto mb-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
              />
            </svg>
            <p className="text-sm text-gray-600">
              Full line-by-line breakdown available after payment
            </p>
          </div>
        </div>

        {/* What You'll Get */}
        <div className="bg-primary-50 rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Get Your Full Negotiation Packet for $99
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
            <div className="text-center">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">📊</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Detailed Analysis
              </h3>
              <p className="text-sm text-gray-600">
                Line-by-line breakdown with Medicare comparisons and overcharge ratios
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">✉️</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Draft Letter
              </h3>
              <p className="text-sm text-gray-600">
                Professional negotiation letter citing your specific overcharges
              </p>
            </div>

            <div className="text-center">
              <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-3xl">📞</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">
                Phone Script
              </h3>
              <p className="text-sm text-gray-600">
                Word-for-word script to guide your call with billing staff
              </p>
            </div>
          </div>

          <PaymentButton billId={billId} />

          <p className="text-center text-sm text-gray-600 mt-4">
            One-time payment. Download immediately after checkout.
          </p>
        </div>

        {/* FAQ */}
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            Common Questions
          </h3>

          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold text-gray-900 mb-1">
                What happens after I pay?
              </p>
              <p className="text-gray-600">
                You'll be redirected to download your complete PDF packet,
                which includes all analysis, letter, and script. We'll also
                email it to you.
              </p>
            </div>

            <div>
              <p className="font-semibold text-gray-900 mb-1">
                Is this guaranteed to work?
              </p>
              <p className="text-gray-600">
                No. We provide tools and information, but we can't guarantee
                your provider will reduce your bill. Success depends on their
                policies and your negotiation.
              </p>
            </div>

            <div>
              <p className="font-semibold text-gray-900 mb-1">
                Do you contact my provider?
              </p>
              <p className="text-gray-600">
                No. We don't contact anyone on your behalf. You use the
                materials we provide to negotiate directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
