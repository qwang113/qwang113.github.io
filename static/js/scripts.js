const languageLinks = document.querySelectorAll('.language-switch a[hreflang]');
if (languageLinks.length) {
  const sections = [...document.querySelectorAll('main section[id]')].reverse();
  let pendingFrame = 0;

  function readingFragment() {
    const target = document.getElementById(location.hash.slice(1));
    if (window.scrollY < 2) return target ? location.hash : '';
    if (target && target !== document.body) {
      const bounds = target.getBoundingClientRect();
      if (bounds.top < window.innerHeight && bounds.bottom > 0) return location.hash;
    }

    // A reader can reach a section by scrolling without changing the URL.
    const readingLine = window.innerHeight * 0.25;
    const section = sections.find(item => item.getBoundingClientRect().top <= readingLine);
    return section ? '#' + section.id : '';
  }

  function updateLanguageLinks() {
    const fragment = readingFragment();
    for (const link of languageLinks) {
      if (link.hash !== fragment) link.hash = fragment;
    }
    pendingFrame = 0;
  }

  function scheduleUpdate() {
    if (!pendingFrame) pendingFrame = requestAnimationFrame(updateLanguageLinks);
  }

  window.addEventListener('scroll', scheduleUpdate, { passive: true });
  window.addEventListener('resize', scheduleUpdate);
  window.addEventListener('pageshow', scheduleUpdate);
  window.addEventListener('hashchange', scheduleUpdate);
  updateLanguageLinks();
}

if (location.protocol === 'http:' || location.protocol === 'https:') {
  marked.setOptions({ mangle: false, headerIds: false });
  for (const section of document.querySelectorAll('[data-content]')) {
    fetch(section.dataset.content)
      .then(response => {
        if (!response.ok) throw new Error(response.statusText);
        return response.text();
      })
      .then(markdown => { section.innerHTML = marked.parse(markdown); })
      .catch(error => console.warn('Using the saved content for', section.dataset.content, error));
  }
}
