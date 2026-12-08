/** Replace each YouTube facade anchor with a privacy-enhanced iframe on click. */
function activate(a: HTMLAnchorElement): void {
  const id = a.dataset.ytId;
  if (!id) return;
  const iframe = document.createElement('iframe');
  iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1`;
  iframe.title = a.dataset.ytTitle ?? 'YouTube';
  iframe.allow = 'autoplay; encrypted-media; picture-in-picture';
  iframe.allowFullscreen = true;
  iframe.className = 'aspect-video w-full rounded-xl border border-border';
  a.replaceWith(iframe);
  iframe.focus();
}

document.addEventListener('click', (e) => {
  const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a.yt');
  if (!a) return;
  e.preventDefault();
  activate(a);
});
