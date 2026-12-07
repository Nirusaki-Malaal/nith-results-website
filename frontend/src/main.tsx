import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// index.html carries static SEO tags for crawlers that do not execute
// JavaScript. Once the app boots, react-helmet-async is the single source of
// truth, so remove the static copies to avoid duplicate meta/canonical tags.
const STATIC_SEO_SELECTORS = [
  'meta[name="description"]',
  'meta[name="robots"]',
  'meta[property^="og:"]',
  'meta[name^="twitter:"]',
  'link[rel="canonical"]',
]

for (const selector of STATIC_SEO_SELECTORS) {
  document.querySelectorAll(selector).forEach((node) => node.remove())
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
