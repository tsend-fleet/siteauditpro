export function getGrade(score) {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

export function getGradeColor(score) {
  if (score >= 90) return '#10b981'; // Green
  if (score >= 80) return '#84cc16'; // Lime
  if (score >= 70) return '#eab308'; // Yellow
  if (score >= 60) return '#f97316'; // Orange
  return '#ef4444'; // Red
}

export function analyzeMetrics(metrics) {
  const analysis = {
    performance: 0,
    accessibility: 0,
    bestPractices: 0,
    seo: 0,
  };

  if (metrics.performance) analysis.performance = metrics.performance;
  if (metrics.accessibility) analysis.accessibility = metrics.accessibility;
  if (metrics.bestPractices) analysis.bestPractices = metrics.bestPractices;
  if (metrics.seo) analysis.seo = metrics.seo;

  return analysis;
}

export function getOverallScore(metrics) {
  const scores = [metrics.performance || 0, metrics.accessibility || 0, metrics.bestPractices || 0, metrics.seo || 0];
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
}

export function getRecommendations(metrics) {
  const recommendations = [];

  if ((metrics.performance || 0) < 70) {
    recommendations.push('❌ Page is too slow - Optimize images and reduce server response time');
  }
  if ((metrics.accessibility || 0) < 70) {
    recommendations.push('⚠️ Accessibility issues - Improve color contrast and ARIA labels');
  }
  if ((metrics.bestPractices || 0) < 70) {
    recommendations.push('⚠️ Best practices violations - Check console errors and outdated libraries');
  }
  if ((metrics.seo || 0) < 70) {
    recommendations.push('❌ SEO issues - Add meta tags, improve structure, and mobile optimization');
  }

  return recommendations;
}
