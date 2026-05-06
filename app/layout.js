import './globals.css'

export const metadata = {
  title: 'SiteAuditPro - Website Analysis Tool',
  description: 'Analyze your website speed, SEO, mobile-friendliness, and more with SiteAuditPro by BenWebStudio',
  keywords: 'website audit, SEO analysis, page speed, website analyzer',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  )
}
