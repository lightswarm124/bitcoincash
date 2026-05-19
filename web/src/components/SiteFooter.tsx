import type { ReactNode } from 'react';

interface SocialLink {
  label: string;
  href: string;
  icon: 'reddit' | 'github' | 'telegram' | 'medium';
}

const socialPaths: Record<SocialLink['icon'], string> = {
  reddit:
    'M1024 456c0 56-44 100-100 100-32 0-60-14-78-38-80 58-192 94-318 96l74 220 184-44c4 0 6 0 8 0 2-42 36-76 80-76s78 36 78 80c0 44-34 78-78 78-34 0-60-18-74-46 0 0-2 2-4 2l-202 48c-10 2-20-4-22-12l-86-250c-122-4-230-38-310-94-18 22-44 36-76 36-56 0-100-44-100-100 0-40 24-76 60-92-4-14-6-30-6-46 0-164 204-298 456-298s456 134 456 298c0 14-2 30-6 44 38 16 64 52 64 94zM278 376c0 40 34 74 74 74s74-34 74-74c0-40-34-74-74-74s-74 34-74 74zM678 172c-34-34-88-50-166-50s-132 16-166 50c-4 4-4 12 0 18 4 4 12 4 16 0 30-30 78-44 150-44 70 0 120 14 150 44 4 4 12 4 16 0 4-6 4-14 0-18zM674 302c-42 0-76 32-76 74 0 40 34 74 76 74 40 0 72-34 72-74 0-42-32-74-72-74z',
  github:
    'M968 604c0 72-24 132-68 178 8 16 30 84-6 176 0 0-56 18-182-68-54 14-110 22-168 22-56 0-112-8-166-22-128 86-182 68-182 68-38-92-14-160-8-176-42-46-68-106-68-178 0-256 156-312 304-330-20-16-38-46-44-88-38-18-134-46-192 56 0 0-36 62-102 68 0 0-66 0-6-40 0 0 44-22 74-98 0 0 40-118 224-78 2-56 2-142 2-158h330c0 22 0 128 0 216 0 62-20 102-44 124 148 16 302 72 302 328zM132 278c-2-2-8-4-12-2s-8 8-6 10c2 4 6 6 12 2 4-2 6-6 6-10zM158 248c-2-2-10 0-14 4s-4 10-2 14c4 2 10 2 14-4 4-4 6-10 2-14zM184 210c-4-2-10 0-14 6s-4 14 0 16c4 2 10 0 14-6s4-12 0-16zM220 174c-4-4-12-4-16 2-6 6-8 12-4 16 4 6 12 4 16-2 6-4 8-12 4-16zM270 152c-2-6-10-8-16-6-8 2-14 8-12 14s10 8 18 6c6-2 12-8 10-14zM310 138c-8 0-14 4-14 10s6 10 14 10c8 0 14-4 14-10s-6-10-14-10zM362 144c-8-2-14 2-16 8 0 4 6 10 14 12s14-2 16-8c0-4-6-10-14-12z',
  medium:
    'M1016 726l-324 162c-2 0-2 0-4 0-4 0-10-2-12-4l-198-326 222-362 320 518c2 4 0 10-4 12zM372 672v-350l312-156zM710 154l286-144c14-8 28 0 28 18v636zM336 724l-298 148-20 12c-2 0-4 2-6 2-4 0-6-2-8-4s-4-6-4-12v-682c0-12 8-26 18-30l294-148c4-2 8-4 12-4 10 0 16 8 16 22v690c0 2 0 4-4 6z',
  telegram:
    'M950 880l-910-356c0 0-44-14-40-42s38-40 38-40l226-76c18-58 72-244 82-280 12-40 20-48 26-50 2 0 4 0 4 0 16-2 28 8 28 8l144 142 228-174c62-26 86 30 86 30l162 816c0 54-74 22-74 22zM836 694c-16-14-394-360-432-396l-22-188c-2-18-18-18-26-4-16 52-54 190-74 252l536 356c0 0 30 20 30 0 0 0 0-8-12-20z',
};

interface SiteFooterProps {
  showTelegram?: boolean;
  socialLinks?: SocialLink[];
  children?: ReactNode;
}

export function SiteFooter({ showTelegram = false, socialLinks, children }: SiteFooterProps) {
  const links: SocialLink[] =
    socialLinks ??
    [
      { label: 'Reddit', href: 'https://www.reddit.com/r/Bitcoincash/', icon: 'reddit' },
      { label: 'GitHub', href: 'https://github.com/zquestz/bitcoincash', icon: 'github' },
      ...(showTelegram ? ([{ label: 'Telegram', href: 'https://t.me/bitcoincash', icon: 'telegram' }] as const) : []),
    ];

  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
        <div className="site-footer__copyright">
          <span>&copy;</span>
          <span>{new Date().getFullYear()}</span>
          <span>bitcoincash.org</span>
        </div>
        <div className="site-footer__social" aria-label="Social links">
          {links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
              <svg viewBox="0 0 1024 1024" className="site-footer__icon" aria-hidden="true">
                <path d={socialPaths[link.icon]} />
              </svg>
            </a>
          ))}
        </div>
        {children}
      </div>
    </footer>
  );
}
