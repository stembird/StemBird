import Head from 'next/head';

const CANONICAL_SITE_URL = 'https://stembird.com';

interface CanonicalTagProps {
  url: string;
}

export default function CanonicalTag({ url }: CanonicalTagProps) {
  const parsedUrl = new URL(url, CANONICAL_SITE_URL);
  const absoluteUrl = `${CANONICAL_SITE_URL}${parsedUrl.pathname}${parsedUrl.search}${parsedUrl.hash}`;
  
  return (
    <Head>
      <link rel="canonical" href={absoluteUrl} />
    </Head>
  );
}