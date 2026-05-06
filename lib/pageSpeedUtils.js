export async function getPageSpeedInsights(url) {
  try {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;
    const response = await fetch(
      `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&key=${apiKey}&strategy=mobile`
    );
    
    if (!response.ok) {
      throw new Error(`PageSpeed API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    return {
      score: data.lighthouseResult?.categories?.performance?.score * 100 || 0,
      metrics: data.lighthouseResult?.audits || {},
      opportunities: data.lighthouseResult?.categories || {},
      fcp: data.lighthouseResult?.audits?.['first-contentful-paint']?.numericValue || 0,
      lcp: data.lighthouseResult?.audits?.['largest-contentful-paint']?.numericValue || 0,
      cls: data.lighthouseResult?.audits?.['cumulative-layout-shift']?.numericValue || 0,
    };
  } catch (error) {
    console.error('PageSpeed error:', error);
    return { error: error.message };
  }
}

export async function getLighthouseMetrics(url) {
  try {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_API_KEY;
    const response = await fetch(
      `https://www.googleapis.com/pagespeedonline/v5/runPagespeed?url=${encodeURIComponent(url)}&key=${apiKey}`
    );
    
    const data = await response.json();
    const lighthouse = data.lighthouseResult;
    
    return {
      performance: Math.round(lighthouse.categories.performance.score * 100),
      accessibility: Math.round(lighthouse.categories.accessibility.score * 100),
      bestPractices: Math.round(lighthouse.categories['best-practices'].score * 100),
      seo: Math.round(lighthouse.categories.seo.score * 100),
    };
  } catch (error) {
    console.error('Lighthouse error:', error);
    return { error: error.message };
  }
}
