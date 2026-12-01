import { SITE } from '../config/site-config.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * Inline SVG icon bodies (24×24 viewBox, stroke-based) — replaces the
 * Font Awesome webfont so no extra CSS/font requests are needed.
 * @type {Record<string, string>}
 */
const SOCIAL_ICONS = {
  instagram:
    '<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>',
  facebook:
    '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  youtube:
    '<path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>',
};

/**
 * @param {Document} doc
 */
export function initSocialLinks(doc = document) {
  const containers = doc.querySelectorAll('[data-social-links]');
  if (!containers.length || !SITE.social?.length) return;

  containers.forEach((container) => {
    if (container.childElementCount > 0) return;

    const variant = container.dataset.socialVariant || 'footer';
    container.classList.add(`social-links--${variant}`);

    SITE.social.forEach(({ id, url, label }) => {
      const link = doc.createElement('a');
      link.href = url;
      link.className = `social-links__item social-links__item--${id}`;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.setAttribute('aria-label', `${label} (otwiera się w nowej karcie)`);

      const icon = doc.createElementNS(SVG_NS, 'svg');
      icon.setAttribute('class', 'icon-svg');
      icon.setAttribute('viewBox', '0 0 24 24');
      icon.setAttribute('aria-hidden', 'true');
      icon.setAttribute('focusable', 'false');
      icon.innerHTML = SOCIAL_ICONS[id] || SOCIAL_ICONS.link;
      link.appendChild(icon);

      container.appendChild(link);
    });
  });
}
