/**
 * Review Page
 *
 * Page where users review and edit extracted line items
 */

import { getBill, getLineItems } from '@/lib/db';
import { ReviewForm } from './ReviewForm';
import { redirect } from 'next/navigation';

interface ReviewPageProps {
  params: {
    billId: string;
  };
}

export default async function ReviewPage({ params }: ReviewPageProps) {
  const { billId } = params;

  // Load bill and line items
  const bill = await getBill(billId);

  if (!bill) {
    redirect('/upload');
  }

  // If already analyzed or beyond, redirect to analysis
  if (bill.status !== 'uploaded' && bill.status !== 'parsed' && bill.status !== 'reviewed') {
    redirect(`/analysis/${billId}`);
  }

  const lineItems = await getLineItems(billId);

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Review Your Bill
          </h1>
          <p className="text-lg text-gray-600">
            We've extracted the following line items from your bill. Please
            review for accuracy and make any necessary edits.
          </p>
        </div>

        {/* Bill Metadata */}
        {(bill.provider_name || bill.service_date) && (
          <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">
              Bill Information
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              {bill.provider_name && (
                <div>
                  <span className="text-gray-500">Provider:</span>
                  <span className="ml-2 font-medium">{bill.provider_name}</span>
                </div>
              )}
              {bill.service_date && (
                <div>
                  <span className="text-gray-500">Service Date:</span>
                  <span className="ml-2 font-medium">
                    {new Date(bill.service_date).toLocaleDateString()}
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Review Form */}
        <ReviewForm billId={billId} initialLineItems={lineItems} />

        {/* Instructions */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Review Tips
          </h3>
          <ul className="space-y-2 text-gray-700 text-sm">
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">•</span>
              <span>
                Check each line item for accuracy. OCR isn't perfect.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">•</span>
              <span>
                Add any missing charges that you know you received.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">•</span>
              <span>
                Remove any duplicates or services you didn't receive.
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">•</span>
              <span>
                Medical billing codes (CPT/HCPCS) help us find reference rates.
                If you know the code, add it!
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">•</span>
              <span>
                Don't worry if some items don't have codes - we'll still analyze
                your total.
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
