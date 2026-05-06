'use client';

import { getGrade, getGradeColor } from '@/lib/metricsUtils';

export default function ScoreCard({ title, score, maxScore = 100 }) {
  const grade = getGrade(score);
  const color = getGradeColor(score);
  const percentage = (score / maxScore) * 100;

  return (
    <div className="card text-center">
      <h3 className="text-lg font-semibold text-gray-700 mb-4">{title}</h3>
      
      <div className="relative w-32 h-32 mx-auto mb-4">
        {/* Circle background */}
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          <circle
            cx="60"
            cy="60"
            r="54"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeDasharray={`${(percentage / 100) * 339.29} 339.29`}
            strokeLinecap="round"
          />
        </svg>

        {/* Score in center */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold" style={{ color }}>{Math.round(score)}</span>
          <span className="text-sm text-gray-600">/100</span>
        </div>
      </div>

      <div className="text-2xl font-bold" style={{ color }}>
        Grade: {grade}
      </div>
      
      <div className="mt-3 text-sm text-gray-600">
        {score >= 90 && '✅ Excellent'}
        {score >= 80 && score < 90 && '✅ Good'}
        {score >= 70 && score < 80 && '⚠️ Fair'}
        {score >= 60 && score < 70 && '⚠️ Poor'}
        {score < 60 && '❌ Very Poor'}
      </div>
    </div>
  );
}
