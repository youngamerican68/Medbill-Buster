/**
 * Disclaimer Page
 *
 * Legal disclaimers and limitations
 */

export default function DisclaimerPage() {
  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg
                className="h-6 w-6 text-yellow-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                  clipRule="evenodd"
                />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm font-semibold text-yellow-800">
                PLEASE READ THIS DISCLAIMER CAREFULLY BEFORE USING MEDBILL
                BUSTER
              </p>
            </div>
          </div>
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Important Disclaimers
        </h1>

        <div className="prose prose-lg max-w-none text-gray-600">
          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            1. Not Legal Advice
          </h2>
          <div className="bg-red-50 border border-red-200 p-6 rounded-lg mb-6">
            <p className="font-semibold text-red-900 mb-2">
              MedBill Buster is NOT a law firm and does NOT provide legal
              advice.
            </p>
            <p className="text-red-800 mb-0">
              We provide informational tools and templates based on publicly
              available data. Nothing on this website or in our generated
              materials constitutes legal advice or creates an
              attorney-client relationship. If you need legal advice, please
              consult a licensed attorney in your jurisdiction.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            2. Not Medical Advice
          </h2>
          <div className="bg-red-50 border border-red-200 p-6 rounded-lg mb-6">
            <p className="font-semibold text-red-900 mb-2">
              MedBill Buster does NOT provide medical advice.
            </p>
            <p className="text-red-800 mb-0">
              We analyze billing codes and charges, not medical treatment. We
              make no representations about the medical necessity,
              appropriateness, or quality of the services you received. Always
              consult with qualified healthcare professionals regarding medical
              decisions.
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            3. Not Financial or Tax Advice
          </h2>
          <p>
            We are not financial advisors, accountants, or tax professionals.
            Our service does not constitute financial or tax advice. Consult
            with qualified professionals regarding your specific financial
            situation.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            4. No Guaranteed Results
          </h2>
          <p>
            <strong>We cannot and do not guarantee:</strong>
          </p>
          <ul>
            <li>
              That your healthcare provider will reduce your bill or accept your
              negotiation
            </li>
            <li>
              Any specific amount of savings or bill reduction
            </li>
            <li>
              That our analysis will identify all overcharges or errors
            </li>
            <li>
              That Medicare reference rates represent what you should pay
            </li>
            <li>
              Any particular outcome from using our templates or materials
            </li>
          </ul>
          <p>
            Negotiation success depends on many factors including your
            provider's policies, your financial situation, and how you conduct
            the negotiation. Past results do not guarantee future outcomes.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            5. Informational Purposes Only
          </h2>
          <p>
            All content provided by MedBill Buster, including:
          </p>
          <ul>
            <li>Bill analysis and pricing comparisons</li>
            <li>Draft negotiation letters</li>
            <li>Phone scripts</li>
            <li>Medicare reference data</li>
            <li>Estimated fair pricing ranges</li>
          </ul>
          <p>
            ...is provided <strong>for informational purposes only</strong>.
            This information is based on publicly available Medicare fee
            schedules and standard analytical methods, but:
          </p>
          <ul>
            <li>May not reflect current rates (data can lag)</li>
            <li>May not apply to your specific geographic area</li>
            <li>May not account for facility-specific factors</li>
            <li>Should not be considered the "correct" or "fair" price</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            6. No Provider Representation
          </h2>
          <p>
            MedBill Buster does NOT:
          </p>
          <ul>
            <li>Act as your representative or agent</li>
            <li>Contact healthcare providers on your behalf</li>
            <li>Negotiate with providers for you</li>
            <li>Provide medical billing advocacy services</li>
            <li>Have any relationship with your healthcare provider</li>
          </ul>
          <p>
            You are responsible for all communications and negotiations with
            your provider. We simply provide tools to help you do so yourself.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            7. Accuracy of Information
          </h2>
          <p>While we strive for accuracy, we make no warranties regarding:</p>
          <ul>
            <li>
              <strong>OCR/Parsing Accuracy:</strong> Our AI may misread or
              misinterpret bill text. You MUST review all extracted data.
            </li>
            <li>
              <strong>Medicare Data:</strong> Reference rates may be outdated,
              incomplete, or not applicable to your situation.
            </li>
            <li>
              <strong>Calculations:</strong> While we use reasonable methods,
              our estimates are approximations, not guarantees.
            </li>
          </ul>
          <p className="font-semibold">
            You are responsible for verifying all information before using it.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            8. User Responsibility
          </h2>
          <p>By using MedBill Buster, you agree that:</p>
          <ul>
            <li>
              You will review and verify all extracted data for accuracy
            </li>
            <li>
              You will customize all draft materials before sending them
            </li>
            <li>
              You are responsible for your own negotiations with providers
            </li>
            <li>
              You will comply with all applicable laws and regulations
            </li>
            <li>
              You will not use our service for any unlawful purpose
            </li>
            <li>
              You understand the limitations described in this disclaimer
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            9. Limitation of Liability
          </h2>
          <p>
            To the maximum extent permitted by law, MedBill Buster and its
            owners, employees, and affiliates shall not be liable for any:
          </p>
          <ul>
            <li>
              Direct, indirect, incidental, or consequential damages arising
              from your use of our service
            </li>
            <li>
              Losses resulting from unsuccessful negotiations or provider
              responses
            </li>
            <li>
              Errors or omissions in our analysis, data, or templates
            </li>
            <li>
              Damages resulting from reliance on our information without
              independent verification
            </li>
          </ul>
          <p>
            Your sole remedy for dissatisfaction with our service is to stop
            using it.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            10. Medicare Reference Data
          </h2>
          <p>
            <strong>Important clarifications about Medicare rates:</strong>
          </p>
          <ul>
            <li>
              Medicare rates are what Medicare pays providers, not what you
              should necessarily pay
            </li>
            <li>
              Hospitals and providers are NOT required to charge Medicare rates
              to non-Medicare patients
            </li>
            <li>
              Medicare rates vary by location, setting, and other factors
            </li>
            <li>
              We use Medicare rates as a reference benchmark only, not as a
              legal standard
            </li>
            <li>
              Actual "fair" pricing may be higher or lower than our estimates
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            11. Third-Party Services
          </h2>
          <p>
            Our service may integrate with third-party services (payment
            processing, storage, etc.). We are not responsible for the actions,
            content, or privacy practices of these third parties. Review their
            terms and policies independently.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            12. Changes to Service
          </h2>
          <p>
            We reserve the right to modify, suspend, or discontinue any aspect
            of our service at any time without notice or liability.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            13. State-Specific Considerations
          </h2>
          <p>
            Healthcare billing laws vary by state. Some states have specific
            protections or requirements for medical billing disputes. We do not
            provide state-specific legal guidance. Research your state's laws or
            consult a local attorney.
          </p>

          <div className="bg-gray-900 text-white p-8 rounded-lg mt-12">
            <h2 className="text-2xl font-bold mb-4">Your Acknowledgment</h2>
            <p className="mb-4">
              By using MedBill Buster, you acknowledge that you have read,
              understood, and agreed to this disclaimer. You understand that:
            </p>
            <ul className="mb-4">
              <li>This service provides tools and information, not advice</li>
              <li>You are responsible for your own decisions and actions</li>
              <li>Results are not guaranteed</li>
              <li>You should consult professionals for legal or medical advice</li>
            </ul>
            <p className="font-semibold mb-0">
              If you do not agree with this disclaimer, do not use our service.
            </p>
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Last Updated: {new Date().toLocaleDateString()}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
