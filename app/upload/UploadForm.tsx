/**
 * Upload Form Component
 *
 * Client component for handling file uploads
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LoadingSpinner } from '@/components/LoadingSpinner';

export function UploadForm() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [email, setEmail] = useState('');
  const [agreedToDisclaimer, setAgreedToDisclaimer] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (!selectedFile) return;

    // Validate file type
    const validTypes = ['application/pdf', 'image/jpeg', 'image/png', 'image/jpg'];
    if (!validTypes.includes(selectedFile.type)) {
      setError('Please upload a PDF or image file (JPG, PNG)');
      setFile(null);
      return;
    }

    // Validate file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (selectedFile.size > maxSize) {
      setError('File size must be less than 10MB');
      setFile(null);
      return;
    }

    setFile(selectedFile);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!file) {
      setError('Please select a file to upload');
      return;
    }

    if (!email) {
      setError('Please enter your email address');
      return;
    }

    if (!agreedToDisclaimer) {
      setError('Please confirm you understand this is not legal or medical advice');
      return;
    }

    setUploading(true);

    try {
      // Step 1: Upload file to Supabase storage via API
      const formData = new FormData();
      formData.append('file', file);
      formData.append('email', email);

      const uploadResponse = await fetch('/api/bills/upload', {
        method: 'POST',
        body: formData,
      });

      if (!uploadResponse.ok) {
        const errorData = await uploadResponse.json();
        throw new Error(errorData.error || 'Failed to upload file');
      }

      const { billId } = await uploadResponse.json();

      // Step 2: Trigger parsing
      const parseResponse = await fetch(`/api/bills/${billId}/parse`, {
        method: 'POST',
      });

      if (!parseResponse.ok) {
        const errorData = await parseResponse.json();
        throw new Error(errorData.error || 'Failed to parse bill');
      }

      // Success - redirect to review page
      router.push(`/review/${billId}`);
    } catch (err) {
      console.error('Upload error:', err);
      setError(err instanceof Error ? err.message : 'An error occurred during upload');
      setUploading(false);
    }
  };

  if (uploading) {
    return (
      <div className="py-12">
        <LoadingSpinner size="lg" text="Uploading and processing your bill..." />
        <p className="text-center text-gray-600 mt-4">
          This may take a few moments. Please don't close this page.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <p className="text-red-800 text-sm">{error}</p>
        </div>
      )}

      {/* Email Field */}
      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Email Address
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
          placeholder="your@email.com"
          required
        />
        <p className="text-sm text-gray-500 mt-1">
          We'll send your negotiation packet to this email
        </p>
      </div>

      {/* File Upload */}
      <div>
        <label
          htmlFor="file"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          Medical Bill (PDF or Image)
        </label>
        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-lg hover:border-primary-400 transition-colors">
          <div className="space-y-1 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-400"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex text-sm text-gray-600">
              <label
                htmlFor="file"
                className="relative cursor-pointer bg-white rounded-md font-medium text-primary-600 hover:text-primary-500 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500"
              >
                <span>Upload a file</span>
                <input
                  id="file"
                  name="file"
                  type="file"
                  className="sr-only"
                  accept=".pdf,.jpg,.jpeg,.png"
                  onChange={handleFileChange}
                  required
                />
              </label>
              <p className="pl-1">or drag and drop</p>
            </div>
            <p className="text-xs text-gray-500">PDF, PNG, JPG up to 10MB</p>
            {file && (
              <p className="text-sm text-primary-600 font-medium mt-2">
                Selected: {file.name}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Disclaimer Checkbox */}
      <div className="flex items-start">
        <div className="flex items-center h-5">
          <input
            id="disclaimer"
            type="checkbox"
            checked={agreedToDisclaimer}
            onChange={(e) => setAgreedToDisclaimer(e.target.checked)}
            className="w-4 h-4 border-gray-300 rounded text-primary-600 focus:ring-primary-500"
            required
          />
        </div>
        <div className="ml-3 text-sm">
          <label htmlFor="disclaimer" className="text-gray-700">
            I understand that MedBill Buster does not provide legal or medical
            advice, and that I am responsible for reviewing all extracted
            information for accuracy.
          </label>
        </div>
      </div>

      {/* Submit Button */}
      <div>
        <button
          type="submit"
          disabled={!file || !email || !agreedToDisclaimer || uploading}
          className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          Upload and Continue
        </button>
      </div>

      {/* What Happens Next */}
      <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
        <p className="font-semibold mb-2">What happens next:</p>
        <ol className="list-decimal list-inside space-y-1">
          <li>We'll extract line items from your bill using AI</li>
          <li>You'll review and edit the extracted information</li>
          <li>We'll analyze charges against Medicare reference rates</li>
          <li>You'll see a preview of potential savings</li>
          <li>Pay $99 to download your full negotiation packet</li>
        </ol>
      </div>
    </form>
  );
}
