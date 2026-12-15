// GitHub Pages serves this project from /ttjproclean-/. Next's default image
// loader does not add that base path to unoptimized image URLs, so do it here.
export default function githubPagesImageLoader({ src }) {
  const normalized = src.startsWith("/") ? src : `/${src}`;
  return `/ttjproclean-${normalized}`;
}
