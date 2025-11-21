/**
 * Upload Page
 *
 * File upload page where users can upload their medical bills
 */

import { DisclaimerBanner } from '@/components/DisclaimerBanner';
import { UploadForm } from './UploadForm';

export default function UploadPage() {
  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Upload Your Medical Bill
          </h1>
          <p className="text-lg text-gray-600">
            Upload a PDF or image of your itemized medical bill to get started.
          </p>
        </div>

        <div className="mb-6">
          <DisclaimerBanner>
            <strong className="font-semibold">Before you upload:</strong> By
            uploading your bill, you confirm that you understand this is not
            legal or medical advice. We use AI to extract information from your
            bill, which you'll review and can edit. All analysis is based on
            publicly available Medicare reference data.
          </DisclaimerBanner>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-8">
          <UploadForm />
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Tips for Best Results
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">✓</span>
              <span>
                Upload an <strong>itemized bill</strong> showing individual
                charges (not just a summary statement)
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">✓</span>
              <span>
                Make sure the bill is <strong>clear and readable</strong> - no
                blurry photos
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">✓</span>
              <span>
                Include all pages if your bill has multiple pages
              </span>
            </li>
            <li className="flex items-start">
              <span className="text-primary-600 mr-2">✓</span>
              <span>
                Look for bills labeled "Itemized Statement" or "Detailed
                Charges"
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
