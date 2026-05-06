import { getPageSpeedInsights, getLighthouseMetrics } from '@/lib/pageSpeedUtils';

export async function POST(request) {
  try {
    const { url } = await request.json();

    // Validate URL
    if (!url) {
      return new Response(JSON.stringify({ error: 'URL is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Ensure URL has protocol
    let cleanUrl = url;
    if (!cleanUrl.startsWith('http://') && !cleanUrl.startsWith('https://')) {
      cleanUrl = 'https://' + cleanUrl;
    }

    // Validate URL format
    try {
      new URL(cleanUrl);
    } catch (e) {
      return new Response(JSON.stringify({ error: 'Invalid URL format' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Get PageSpeed data
    const pageSpeedData = await getPageSpeedInsights(cleanUrl);
    
    // Get Lighthouse metrics
    const lighthouseData = await getLighthouseMetrics(cleanUrl);

    if (pageSpeedData.error || lighthouseData.error) {
      return new Response(
        JSON.stringify({
          error: pageSpeedData.error || lighthouseData.error,
          url: cleanUrl,
        }),
        {
          status: 400,
          headers: { 'Content-Type': 'application/json' },
        }
      );
    }

    // Combine data
    const analysisResult = {
      url: cleanUrl,
      timestamp: new Date().toISOString(),
      pageSpeed: pageSpeedData.score,
      lighthouse: lighthouseData,
      metrics: {
        fcp: pageSpeedData.fcp,
        lcp: pageSpeedData.lcp,
        cls: pageSpeedData.cls,
      },
    };

    return new Response(JSON.stringify(analysisResult), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Analysis error:', error);
    return new Response(
      JSON.stringify({ error: 'Failed to analyze website: ' + error.message }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      }
    );
  }
}
