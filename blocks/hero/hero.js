import { createOptimizedPicture } from '../../scripts/aem.js';

function isImageUrl(text) {
  return /\.(jpg|jpeg|png|webp|svg|avif)(\?.*)?$/i.test(text.trim());
}

export default function decorate(block) {
  const rows = [...block.children];
  rows.forEach((row) => {
    [...row.children].forEach((col) => {
      // Check for image URL stored as text or link
      const link = col.querySelector('a');
      const text = col.textContent.trim();

      if (link && isImageUrl(link.href)) {
        const pic = createOptimizedPicture(link.href, link.textContent || '', true, [{ width: '1600' }]);
        col.innerHTML = '';
        col.appendChild(pic);
      } else if (!link && isImageUrl(text)) {
        const pic = createOptimizedPicture(text, '', true, [{ width: '1600' }]);
        col.innerHTML = '';
        col.appendChild(pic);
      } else if (col.querySelector('img[src="about:error"]')) {
        // Handle failed image references - try alt text as path hint
        const img = col.querySelector('img');
        if (img && img.alt) {
          const pic = createOptimizedPicture(img.alt, img.alt, true, [{ width: '1600' }]);
          col.innerHTML = '';
          col.appendChild(pic);
        }
      }
    });
  });
}
