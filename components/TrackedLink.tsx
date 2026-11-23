'use client';

import Link from 'next/link';
import { trackCTAClick } from '@/lib/gtag';

interface Props {
  href: string;
  ctaName: string;
  location: string;
  className?: string;
  children: React.ReactNode;
}

export function TrackedLink({ href, ctaName, location, className, children }: Props) {
  return (
    <Link href={href} className={className} onClick={() => trackCTAClick(ctaName, location)}>
      {children}
    </Link>
  );
}
