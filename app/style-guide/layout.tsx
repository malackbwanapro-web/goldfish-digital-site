import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Style Guide | Goldfish Marketing' },
  robots: {
    index: false,
    follow: false,
  },
};

export default function StyleGuideLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
