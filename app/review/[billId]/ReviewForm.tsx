/**
 * Review Form Component
 *
 * Client component for editing bill line items
 */

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import type { BillLineItem } from '@/lib/types/database';
import { LoadingSpinner } from '@/components/LoadingSpinner';

interface LineItemRow {
  id?: string;
  description: string;
  code: string;
  amount: string;
}

interface ReviewFormProps {
  billId: string;
  initialLineItems: BillLineItem[];
}

export function ReviewForm({ billId, initialLineItems }: ReviewFormProps) {
  const router = useRouter();
  const [lineItems, setLineItems] = useState<LineItemRow[]>(
    initialLineItems.map((item) => ({
      id: item.id,
      description: item.description,
      code: item.code || '',
      amount: item.amount.toString(),
    }))
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAddRow = () => {
    setLineItems([
      ...lineItems,
      { description: '', code: '', amount: '' },
    ]);
  };

  const handleRemoveRow = (index: number) => {
    setLineItems(lineItems.filter((_, i) => i !== index));
  };

  const handleChange = (
    index: number,
    field: keyof LineItemRow,
    value: string
  ) => {
    const updated = [...lineItems];
    updated[index] = { ...updated[index], [field]: value };
    setLineItems(updated);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validate
    const validItems = lineItems.filter(
      (item) => item.description.trim() && item.amount.trim()
    );

    if (validItems.length === 0) {
      setError('Please add at least one line item with a description and amount');
      return;
    }

    // Validate amounts
    for (const item of validItems) {
      const amount = parseFloat(item.amount);
      if (isNaN(amount) || amount <= 0) {
        setError(`Invalid amount: ${item.amount}. Please enter a valid positive number.`);
        return;
      }
    }

    setSaving(true);

    try {
      // Step 1: Save line items
      const saveResponse = await fetch(`/api/bills/${billId}/line-items`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lineItems: validItems.map((item) => ({
            description: item.description.trim(),
            code: item.code.trim() || undefined,
            amount: parseFloat(item.amount),
          })),
        }),
      });

      if (!saveResponse.ok) {
        const errorData = await saveResponse.json();
        throw new Error(errorData.error || 'Failed to save line items');
      }

      // Step 2: Trigger analysis
      const analyzeResponse = await fetch(`/api/bills/${billId}/analyze`, {
        method: 'POST',
      });

      if (!analyzeResponse.ok) {
        const errorData = await analyzeResponse.json();
        throw new Error(errorData.error || 'Failed to analyze bill');
      }

      // Success - redirect to analysis page
      router.push(`/analysis/${billId}`);
    } catch (err) {
      console.error('Save error:', err);
      setError(err instanceof Error ? err.message : 'An error occurred');
      setSaving(false);
    }
  };

  if (saving) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-12">
        <LoadingSpinner size="lg" text="Analyzing your bill..." />
        <p className="text-center text-gray-600 mt-4">
          Comparing your charges with Medicare reference rates. This will take a
          few moments.
        </p>
      </div>
    );
  }

  const total = lineItems.reduce((sum, item) => {
    const amount = parseFloat(item.amount);
    return sum + (isNaN(amount) ? 0 : amount);
  }, 0);

  return (
    <div className="bg-white rounded-lg shadow-sm">
      <form onSubmit={handleSubmit}>
        {/* Error Message */}
        {error && (
          <div className="p-6 pb-0">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/2">
                  Description
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">
                  Code (CPT/HCPCS)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">
                  Amount ($)
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {lineItems.map((item, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) =>
                        handleChange(index, 'description', e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500 text-sm"
                      placeholder="e.g., Emergency Room Visit"
                      required
                    />
                  </td>
                  <td className="px-6 py-4">
                    <input
                      type="text"
                      value={item.code}
                      onChange={(e) =>
                        handleChange(index, 'code', e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500 text-sm"
                      placeholder="e.g., 99284"
                    />
                  </td>
                  <td className="px-6 py-4">
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      value={item.amount}
                      onChange={(e) =>
                        handleChange(index, 'amount', e.target.value)
                      }
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-primary-500 focus:border-primary-500 text-sm"
                      placeholder="0.00"
                      required
                    />
                  </td>
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => handleRemoveRow(index)}
                      className="text-red-600 hover:text-red-800 text-sm font-medium"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <button
              type="button"
              onClick={handleAddRow}
              className="text-primary-600 hover:text-primary-700 font-medium text-sm flex items-center"
            >
              <svg
                className="w-5 h-5 mr-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Line Item
            </button>

            <div className="text-right">
              <div className="text-sm text-gray-500">Total Billed</div>
              <div className="text-2xl font-bold text-gray-900">
                ${total.toFixed(2)}
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            Save & Analyze Bill
          </button>
        </div>
      </form>
    </div>
  );
}
