import { Helmet } from 'react-helmet-async';
import { SITE_NAME, SITE_URL } from '../config/site';

type SeoProps = {
  title: string;
  description: string;
  path: string;
  type?: string;
  roll?: string;
  noindex?: boolean;
};

const BREADCRUMB_LABELS: Record<string, string> = {
  '/about': 'About',
  '/contact': 'Contact',
  '/faq': 'FAQ',
  '/privacy': 'Privacy Policy',
};

const DEFAULT_ROBOTS = 'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';

function Seo({ title, description, path, type = 'website', roll, noindex = false }: SeoProps) {
  const hasBrand = /NITH/i.test(title);
  const fullTitle = path === '/' || hasBrand ? title : `${title} | ${SITE_NAME}`;
  const url = `${SITE_URL}${path}`;
  const ogImageUrl = roll
    ? `${SITE_URL}/api/og/${roll.toUpperCase()}`
    : `${SITE_URL}/assets/og-default.jpg`;
  const shouldNoindex = noindex || Boolean(roll);
  const breadcrumbLabel = BREADCRUMB_LABELS[path];

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={shouldNoindex ? 'noindex,follow' : DEFAULT_ROBOTS} />
      <link rel="canonical" href={url} />

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_IN" />
      <meta property="og:url" content={url} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImageUrl} />
      <meta property="og:image:type" content={roll ? 'image/png' : 'image/jpeg'} />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={`${SITE_NAME} — NIT Hamirpur student results portal`} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImageUrl} />
      <meta name="twitter:image:alt" content={`${SITE_NAME} — NIT Hamirpur student results portal`} />

      {breadcrumbLabel && (
        <script type="application/ld+json">
          {JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: breadcrumbLabel, item: url },
            ],
          })}
        </script>
      )}
    </Helmet>
  );
}

export default Seo;
