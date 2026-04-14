import Image from 'next/image';
import Link from 'next/link';

import { cn } from '@kit/ui/utils';

export function LogoImage({
  className,
  width = 120,
}: {
  className?: string;
  width?: number;
}) {
  return (
    <Image
      src="/images/wonow-logo.jpg"
      alt="Wonow"
      width={width}
      height={Math.round((width * 140) / 733)}
      priority
      className={cn('h-auto w-auto object-contain', className)}
    />
  );
}

export function AppLogo({
  href,
  label,
  className,
}: {
  href?: string | null;
  className?: string;
  label?: string;
}) {
  if (href === null) {
    return <LogoImage className={className} />;
  }

  return (
    <Link
      aria-label={label ?? 'Wonow'}
      href={href ?? '/'}
      prefetch={true}
      className="mx-auto md:mx-0"
    >
      <LogoImage className={className} />
    </Link>
  );
}
