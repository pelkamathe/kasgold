
import { Helmet } from "react-helmet-async";

export default function SEO({
  title,
  description,
  path = "/",
}) {
  const siteName = "KAS GOLD";
  const siteUrl = "https://ksgold.netlify.app";
  const fullUrl = `${siteUrl}${path}`;

  return (
    <Helmet>
      <title>{title}</title>

      <meta
        name="description"
        content={description}
      />

      <meta name="robots" content="index, follow" />

      <link rel="canonical" href={fullUrl} />

      {/* Open Graph - Facebook, WhatsApp, etc. */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={fullUrl} />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </Helmet>
  );
}
