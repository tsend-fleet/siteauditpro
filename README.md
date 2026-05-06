# SiteAuditPro - Website Analysis Tool

Professional website audit and analysis tool built with Next.js by BenWebStudio.

![SiteAuditPro](./public/logo.png)

## Features

✅ **Performance Analysis** - Detailed page speed and performance metrics
✅ **SEO Scoring** - Complete SEO analysis and recommendations
✅ **Accessibility Audit** - WCAG compliance checking
✅ **Best Practices** - Security and best practices validation
✅ **Core Web Vitals** - FCP, LCP, CLS metrics
✅ **PDF Reports** - Download professional analysis reports
✅ **Mobile Testing** - Mobile-friendly detection
✅ **Real-time Analysis** - Instant website analysis

## Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **Backend**: Next.js API Routes
- **APIs**: Google PageSpeed Insights API
- **PDF**: Canvas-based PDF generation
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Google API Key (free)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/siteauditpro.git
   cd siteauditpro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Get Google API Key**
   - Go to: https://console.cloud.google.com
   - Create a new project
   - Search for "PageSpeed Insights API" and enable it
   - Go to Credentials and create an API Key
   - Copy the key

4. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

5. **Edit `.env.local`** and add your Google API Key:
   ```
   NEXT_PUBLIC_GOOGLE_API_KEY=YOUR_API_KEY_HERE
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Visit: http://localhost:3000

## Deployment to Vercel

### Step 1: Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### Step 2: Deploy to Vercel

1. Go to https://vercel.com
2. Click "New Project"
3. Import your GitHub repository
4. In Environment Variables, add:
   - Name: `NEXT_PUBLIC_GOOGLE_API_KEY`
   - Value: Your Google API Key
5. Click "Deploy"

That's it! Your site will be live in minutes.

## How to Use

1. **Enter a website URL** in the input field
2. **Click "Analyze"** to start the analysis
3. **View detailed results** including:
   - Overall score and grade
   - Performance metrics
   - SEO recommendations
   - Core Web Vitals
   - Accessibility analysis
4. **Download PDF Report** for your records

## API Endpoints

### POST `/api/analyze`

Analyzes a website and returns audit data.

**Request:**
```json
{
  "url": "https://example.com"
}
```

**Response:**
```json
{
  "url": "https://example.com",
  "timestamp": "2026-05-06T10:30:00Z",
  "pageSpeed": 85,
  "lighthouse": {
    "performance": 85,
    "accessibility": 92,
    "bestPractices": 88,
    "seo": 78
  },
  "metrics": {
    "fcp": 1200,
    "lcp": 2500,
    "cls": 0.08
  }
}
```

## File Structure

```
siteauditpro/
├── app/
│   ├── api/
│   │   └── analyze/
│   │       └── route.js
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   ├── URLInput.js
│   ├── ScoreCard.js
│   ├── ResultsDisplay.js
│   └── PDFGenerator.js
├── lib/
│   ├── pageSpeedUtils.js
│   └── metricsUtils.js
├── public/
│   └── logo.png
├── .env.local
├── package.json
├── tailwind.config.js
└── next.config.js
```

## Customization

### Change Branding

Edit `app/page.js` to customize:
- Company name
- Header colors
- Footer information
- Logo

### Modify Scoring System

Edit `lib/metricsUtils.js` to change:
- Grade cutoffs (A, B, C, D, F)
- Recommendation messages
- Score calculations

### Update Colors

Edit `tailwind.config.js` to change:
- Primary color
- Secondary color
- Accent color

## Troubleshooting

### "API Key Invalid" Error
- Check your Google API Key is correct
- Ensure PageSpeed Insights API is enabled in Google Cloud
- Wait 5-10 minutes after enabling the API

### "Failed to Analyze Website"
- Check the URL is accessible and valid
- Ensure the website is not blocked or requires authentication
- Try a different website to test

### Slow Analysis
- Google's API can take 30-60 seconds per website
- This is normal behavior
- Subsequent requests may be cached and faster

## Support

For issues or questions:
- Email: taqecomm@gmail.com
- GitHub: Create an issue in the repository

## License

MIT License - Feel free to use and modify for your projects.

## About

Built with ❤️ by **BenWebStudio**

Professional website design and analysis services.

---

**Last Updated**: May 2026
