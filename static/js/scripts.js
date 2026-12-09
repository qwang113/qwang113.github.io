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
