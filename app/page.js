'use client';

import { useState } from 'react';
import Image from 'next/image';
import URLInput from '@/components/URLInput';
import ResultsDisplay from '@/components/ResultsDisplay';

export default function Home() {
  const [results, setResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async (url) => {
    setIsLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ url }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.error || 'Failed to analyze website');
        return;
      }

      setResults(data);
    } catch (err) {
      setError('Error analyzing website: ' + err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <header className="gradient-primary text-white py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-white rounded-full p-2 flex items-center justify-center">
              <div className="text-2xl font-bold text-blue-600">SAP</div>
            </div>
            <div>
              <h1 className="text-4xl font-bold">SiteAuditPro</h1>
              <p className="text-blue-100">Professional Website Analysis & Audit Tool</p>
            </div>
          </div>
          <p className="text-blue-100 max-w-2xl">
            Analyze your website's performance, SEO, accessibility, and best practices. Get detailed insights to improve your online presence.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Input Section */}
        <div className="card mb-8 border-2 border-blue-200">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Analyze Your Website</h2>
          <URLInput onAnalyze={handleAnalyze} isLoading={isLoading} />
          
          {isLoading && (
            <div className="mt-6 text-center">
              <div className="spinner mx-auto mb-4"></div>
              <p className="text-gray-600">Analyzing your website... This may take a minute.</p>
            </div>
          )}
        </div>

        {/* Error Display */}
        {error && (
          <div className="card bg-red-50 border-2 border-red-200 mb-8">
            <h3 className="text-lg font-bold text-red-600 mb-2">Error</h3>
            <p className="text-red-600">{error}</p>
          </div>
        )}

        {/* Results Display */}
        {results && <ResultsDisplay data={results} />}

        {/* Info Section */}
        {!results && !isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="card">
              <h3 className="text-xl font-bold text-gray-800 mb-3">🚀 Performance</h3>
              <p className="text-gray-600">
                Measure your website's speed and performance metrics including FCP, LCP, and CLS.
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold text-gray-800 mb-3">📱 Mobile-Friendly</h3>
              <p className="text-gray-600">
                Check how your website performs on mobile devices and tablet screens.
              </p>
            </div>
            <div className="card">
              <h3 className="text-xl font-bold text-gray-800 mb-3">🔍 SEO</h3>
              <p className="text-gray-600">
                Get detailed SEO recommendations to improve your search engine visibility.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8 mt-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="mb-2">© 2026 SiteAuditPro by BenWebStudio</p>
          <p className="text-sm">Contact: taqecomm@gmail.com</p>
        </div>
      </footer>
    </main>
  );
}
