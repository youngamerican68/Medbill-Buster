/**
 * Header Component
 *
 * Main navigation header shown on all pages
 */

import Link from 'next/link';

export function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo / Brand */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="text-2xl font-bold text-primary-600">
                💊 MedBill Buster
              </div>
            </Link>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/how-it-works"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              How It Works
            </Link>
            <Link
              href="/privacy"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/disclaimer"
              className="text-gray-700 hover:text-primary-600 font-medium transition-colors"
            >
              Disclaimer
            </Link>
            <Link
              href="/upload"
              className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors"
            >
              Upload Bill
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Link
              href="/upload"
              className="bg-primary-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-700 transition-colors text-sm"
            >
              Upload
            </Link>
          </div>
        </div>
      </nav>

      {/* Mobile menu - can be enhanced with state management later */}
      <div className="md:hidden border-t border-gray-200">
        <div className="px-4 py-3 space-y-2">
          <Link
            href="/how-it-works"
            className="block text-gray-700 hover:text-primary-600 font-medium py-2"
          >
            How It Works
          </Link>
          <Link
            href="/privacy"
            className="block text-gray-700 hover:text-primary-600 font-medium py-2"
          >
            Privacy
          </Link>
          <Link
            href="/disclaimer"
            className="block text-gray-700 hover:text-primary-600 font-medium py-2"
          >
            Disclaimer
          </Link>
        </div>
      </div>
    </header>
  );
}
