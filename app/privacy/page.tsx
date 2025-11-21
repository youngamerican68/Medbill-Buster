/**
 * Privacy Policy Page
 */

export default function PrivacyPage() {
  return (
    <div className="bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Privacy Policy
        </h1>

        <div className="prose prose-lg max-w-none text-gray-600">
          <p className="text-sm text-gray-500 mb-8">
            Last Updated: {new Date().toLocaleDateString()}
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            1. Overview
          </h2>
          <p>
            MedBill Buster ("we", "us", "our") is committed to protecting your
            privacy. This Privacy Policy explains how we collect, use, and
            safeguard your information when you use our service.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            2. Information We Collect
          </h2>
          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
            2.1 Information You Provide
          </h3>
          <ul>
            <li>
              <strong>Medical Bills:</strong> PDF or image files of your medical
              bills containing itemized charges, provider information, and
              service dates.
            </li>
            <li>
              <strong>Contact Information:</strong> Email address for sending
              your negotiation packet and updates.
            </li>
            <li>
              <strong>Edited Data:</strong> Any modifications you make to
              extracted line items.
            </li>
          </ul>

          <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
            2.2 Automatically Collected Information
          </h3>
          <ul>
            <li>Device information and browser type</li>
            <li>IP address</li>
            <li>Usage data and analytics</li>
            <li>Cookies and similar tracking technologies</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            3. How We Use Your Information
          </h2>
          <p>We use your information to:</p>
          <ul>
            <li>Process and analyze your medical bills</li>
            <li>Generate your negotiation packet</li>
            <li>Send you your completed analysis via email</li>
            <li>Process payments securely</li>
            <li>Improve our service and user experience</li>
            <li>Respond to customer service inquiries</li>
            <li>
              Comply with legal obligations (e.g., tax reporting, fraud
              prevention)
            </li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            4. Data Security
          </h2>
          <p>We implement industry-standard security measures including:</p>
          <ul>
            <li>
              <strong>Encryption:</strong> All data is encrypted in transit
              (HTTPS) and at rest
            </li>
            <li>
              <strong>Secure Storage:</strong> Files are stored in secure,
              access-controlled cloud storage
            </li>
            <li>
              <strong>Access Controls:</strong> Strict internal access policies
              and authentication
            </li>
            <li>
              <strong>Payment Security:</strong> Payment processing via Stripe
              (PCI-DSS compliant)
            </li>
          </ul>
          <p className="font-semibold">
            However, no method of transmission over the Internet is 100% secure.
            We cannot guarantee absolute security.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            5. Data Sharing and Disclosure
          </h2>
          <p>
            <strong>We do NOT sell your personal information.</strong>
          </p>
          <p>We may share your information with:</p>
          <ul>
            <li>
              <strong>Service Providers:</strong> Third-party services that help
              us operate (e.g., cloud storage, payment processing, analytics).
              These providers are contractually bound to protect your data.
            </li>
            <li>
              <strong>Legal Requirements:</strong> When required by law,
              subpoena, or legal process.
            </li>
            <li>
              <strong>Business Transfers:</strong> In the event of a merger,
              acquisition, or sale of assets.
            </li>
          </ul>
          <p>
            <strong>We do NOT:</strong>
          </p>
          <ul>
            <li>Share your information with healthcare providers</li>
            <li>Contact your healthcare provider on your behalf</li>
            <li>Sell or rent your data to third parties</li>
          </ul>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            6. Data Retention
          </h2>
          <p>We retain your data:</p>
          <ul>
            <li>
              <strong>Bills and Analysis:</strong> For a reasonable period to
              allow you to download your packet and for our business records.
            </li>
            <li>
              <strong>Payment Information:</strong> As required for tax and
              accounting purposes (typically 7 years).
            </li>
            <li>
              <strong>Usage Data:</strong> Aggregated and anonymized data may be
              retained indefinitely for analytics.
            </li>
          </ul>
          <p>
            You may request deletion of your data by contacting us (see Contact
            section below).
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            7. Your Rights
          </h2>
          <p>Depending on your location, you may have the right to:</p>
          <ul>
            <li>
              <strong>Access:</strong> Request a copy of your personal data
            </li>
            <li>
              <strong>Correction:</strong> Request correction of inaccurate data
            </li>
            <li>
              <strong>Deletion:</strong> Request deletion of your data (subject
              to legal retention requirements)
            </li>
            <li>
              <strong>Portability:</strong> Request your data in a
              machine-readable format
            </li>
            <li>
              <strong>Opt-out:</strong> Opt-out of marketing communications
            </li>
          </ul>
          <p>
            To exercise these rights, contact us at the email address provided
            below.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            8. HIPAA Notice
          </h2>
          <p>
            <strong>Important:</strong> MedBill Buster is NOT a covered entity
            or business associate under HIPAA. We do not provide healthcare
            services, and we are not part of your provider's billing operations.
            We are a consumer tool that you use independently to analyze your
            own bills.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            9. Children's Privacy
          </h2>
          <p>
            Our service is not intended for children under 18. We do not
            knowingly collect information from children. If you are a parent or
            guardian and believe we have collected information about a child,
            please contact us.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            10. Changes to This Policy
          </h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify
            you of material changes by posting the new policy on this page and
            updating the "Last Updated" date.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">
            11. Contact Us
          </h2>
          <p>
            If you have questions about this Privacy Policy or wish to exercise
            your privacy rights, contact us at:
          </p>
          <p className="bg-gray-50 p-4 rounded border border-gray-200">
            <strong>Email:</strong> privacy@medbillbuster.com
            <br />
            <strong>Address:</strong> [Your Business Address]
          </p>

          <div className="bg-blue-50 border-l-4 border-primary-600 p-6 mt-8">
            <p className="font-semibold mb-2">Your Privacy Matters</p>
            <p className="mb-0">
              We understand that medical billing information is sensitive. We
              are committed to protecting your data and using it only for the
              purposes described in this policy. If you have any concerns,
              please don't hesitate to reach out.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
