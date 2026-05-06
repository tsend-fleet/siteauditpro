'use client';

import { useState } from 'react';
import ScoreCard from './ScoreCard';
import PDFGenerator from './PDFGenerator';
import { getRecommendations } from '@/lib/metricsUtils';

export default function ResultsDisplay({ data }) {
  const [showPDF, setShowPDF] = useState(false);

  if (!data) return null;

  const recommendations = getRecommendations(data.lighthouse);
  const overallScore = Math.round(
    (data.lighthouse.performance +
      data.lighthouse.accessibility +
      data.lighthouse.bestPractices +
      data.lighthouse.seo) /
      4
  );

  return (
    <div className="w-full mt-8">
      {/* Overall Score */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Website Analysis Results for: <span className="text-blue-600 break-all">{data.url}</span>
        </h2>
        
        <ScoreCard title="Overall Score" score={overallScore} />
      </div>

      {/* Detailed Scores */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <ScoreCard title="Performance" score={data.lighthouse.performance} />
        <ScoreCard title="Accessibility" score={data.lighthouse.accessibility} />
        <ScoreCard title="Best Practices" score={data.lighthouse.bestPractices} />
        <ScoreCard title="SEO" score={data.lighthouse.seo} />
      </div>

      {/* Core Web Vitals */}
      {data.metrics && (
        <div className="card mb-8">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Core Web Vitals</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">First Contentful Paint</p>
              <p className="text-2xl font-bold text-gray-800">
                {data.metrics.fcp ? (data.metrics.fcp / 1000).toFixed(2) : 'N/A'}s
              </p>
              <p className="text-xs text-gray-500 mt-1">Target: &lt;1.8s</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Largest Contentful Paint</p>
              <p className="text-2xl font-bold text-gray-800">
                {data.metrics.lcp ? (data.metrics.lcp / 1000).toFixed(2) : 'N/A'}s
              </p>
              <p className="text-xs text-gray-500 mt-1">Target: &lt;2.5s</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <p className="text-sm text-gray-600 mb-2">Cumulative Layout Shift</p>
              <p className="text-2xl font-bold text-gray-800">
                {data.metrics.cls ? data.metrics.cls.toFixed(3) : 'N/A'}
              </p>
              <p className="text-xs text-gray-500 mt-1">Target: &lt;0.1</p>
            </div>
          </div>
        </div>
      )}

      {/* Recommendations */}
      <div className="card mb-8">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">Recommendations</h3>
        <ul className="space-y-3">
          {recommendations.length > 0 ? (
            recommendations.map((rec, idx) => (
              <li key={idx} className="flex items-start gap-3 text-gray-700">
                <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                  {rec.includes('❌') && <span className="text-red-600">✘</span>}
                  {rec.includes('⚠️') && <span className="text-yellow-600">⚠</span>}
                </span>
                <span>{rec}</span>
              </li>
            ))
          ) : (
            <li className="text-green-600 font-semibold">✅ No major issues found!</li>
          )}
        </ul>
      </div>

      {/* Download PDF Button */}
      <div className="flex gap-4 justify-center">
        <button
          onClick={() => setShowPDF(true)}
          className="btn-primary"
        >
          📄 Download PDF Report
        </button>
      </div>

      {/* PDF Generator Modal */}
      {showPDF && (
        <PDFGenerator data={data} onClose={() => setShowPDF(false)} />
      )}
    </div>
  );
}
