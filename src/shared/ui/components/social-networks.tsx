'use client';

import { Link } from '@/i18n/navigation';

import { cn } from '@/shared/lib/utils/cn';
import { FacebookIcon } from '@/shared/ui/icons/socials/fb';
import { InstagramIcon } from '@/shared/ui/icons/socials/inst';
import { XIcon } from '@/shared/ui/icons/socials/x';

// Add the real profile URL to show an icon. Links without a URL are not rendered.
const SOCIAL_LINKS = [
  { label: 'X', href: '', Icon: XIcon },
  { label: 'Facebook', href: '', Icon: FacebookIcon },
  { label: 'Instagram', href: '', Icon: InstagramIcon },
];

const ACTIVE_SOCIAL_LINKS = SOCIAL_LINKS.filter(link => link.href);

export const hasSocialLinks = ACTIVE_SOCIAL_LINKS.length > 0;

type SocialNetworksProps = {
  linkClassName?: string;
  className?: string;
};

export const SocialNetworks = ({
  linkClassName,
  className,
}: SocialNetworksProps) => {
  if (!hasSocialLinks) return null;

  return (
    <nav className={cn('flex items-center gap-5', className)}>
      {ACTIVE_SOCIAL_LINKS.map(({ label, href, Icon }) => (
        <Link
          key={label}
          href={href}
          aria-label={label}
          className={cn(linkClassName)}
        >
          <Icon />
        </Link>
      ))}
    </nav>
  );
};
