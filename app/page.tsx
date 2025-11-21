/**
 * Landing Page
 *
 * Main homepage with hero, how it works, and FAQ sections
 */

import Link from 'next/link';
import { DisclaimerBanner } from '@/components/DisclaimerBanner';

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Fight Back Against
              <span className="text-primary-600"> Surprise Medical Bills</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Upload your hospital bill, see potential savings, and get a
              ready-to-send negotiation packet with letters and call scripts in
              minutes.
            </p>

            <div className="mb-8">
              <DisclaimerBanner variant="info">
                <strong className="font-semibold">
                  Not legal or medical advice.
                </strong>{' '}
                This tool uses public Medicare reference data to help you
                prepare your own negotiation materials.
              </DisclaimerBanner>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/upload"
                className="bg-primary-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-700 transition-colors shadow-lg"
              >
                Upload Your Bill
              </Link>
              <Link
                href="/how-it-works"
                className="bg-white text-primary-600 border-2 border-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-primary-50 transition-colors"
              >
                See How It Works
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* How It Works Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          How It Works in 3 Steps
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Step 1 */}
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary-600">1</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">Upload & Review</h3>
            <p className="text-gray-600">
              Upload your medical bill (PDF or image). We'll extract the line
              items using AI, and you can review and edit them for accuracy.
            </p>
          </div>

          {/* Step 2 */}
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary-600">2</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">
              See Potential Savings
            </h3>
            <p className="text-gray-600">
              We compare your charges against Medicare reference rates to
              identify potential overcharges and estimate fair pricing.
            </p>
          </div>

          {/* Step 3 */}
          <div className="text-center">
            <div className="bg-primary-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-primary-600">3</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">
              Get Your Negotiation Packet
            </h3>
            <p className="text-gray-600">
              Pay $99 and download a complete packet with itemized analysis,
              draft negotiation letter, and phone call script.
            </p>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            What You Get
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-3 text-primary-600">
                📊 Detailed Analysis
              </h3>
              <p className="text-gray-600">
                Line-by-line breakdown comparing your charges to Medicare
                reference rates, with clear identification of potential
                overcharges.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-3 text-primary-600">
                ✉️ Draft Negotiation Letter
              </h3>
              <p className="text-gray-600">
                Professional, respectful letter template you can customize and
                send to your provider's billing department.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-3 text-primary-600">
                📞 Phone Call Script
              </h3>
              <p className="text-gray-600">
                Word-for-word script to guide your conversation with billing
                staff, including key talking points and questions to ask.
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-semibold mb-3 text-primary-600">
                💰 Fair Price Estimates
              </h3>
              <p className="text-gray-600">
                Estimated fair pricing range based on Medicare rates and typical
                commercial insurance allowances.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-6">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">
              Is this legal advice?
            </h3>
            <p className="text-gray-600">
              No. We are not a law firm and do not provide legal advice. We
              provide tools and templates based on public Medicare reference
              data. You should review all materials and consult a qualified
              attorney if you need legal advice.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">
              Do you contact my hospital or provider?
            </h3>
            <p className="text-gray-600">
              No. We do not contact your healthcare provider on your behalf. We
              provide you with the tools and information to negotiate directly
              with them yourself.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">
              How accurate are the Medicare reference rates?
            </h3>
            <p className="text-gray-600">
              We use publicly available Medicare fee schedules as reference
              points. Actual fair pricing can vary by region, facility type, and
              other factors. Our estimates provide a reasonable benchmark for
              negotiation.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">
              Is my medical information secure?
            </h3>
            <p className="text-gray-600">
              Yes. We store your uploaded bills securely using industry-standard
              encryption. We do not share your data with third parties. See our{' '}
              <Link href="/privacy" className="text-primary-600 hover:underline">
                Privacy Policy
              </Link>{' '}
              for details.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">
              What if I'm not happy with the results?
            </h3>
            <p className="text-gray-600">
              The $99 fee covers the cost of generating your personalized
              analysis and negotiation packet. While we strive for accuracy, we
              cannot guarantee specific negotiation outcomes as those depend on
              your provider's policies.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">
              Can this help with insurance claims?
            </h3>
            <p className="text-gray-600">
              Our tool is designed primarily for uninsured or underinsured
              patients negotiating directly with providers. If you have
              insurance, consider working with your insurance company first to
              resolve billing disputes.
            </p>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-primary-600 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">
            Ready to Fight Your Medical Bill?
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            Upload your bill now and see your potential savings in minutes.
          </p>
          <Link
            href="/upload"
            className="bg-white text-primary-600 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
          >
            Get Started
          </Link>
        </div>
      </div>
    </div>
  );
}
