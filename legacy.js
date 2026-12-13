function redirectLegacyLink() {
  const [section, anchor] = location.hash.slice(1).split('/');
  const experience = section === 'experience' || section === 'journey';
  if (experience) {
    location.replace('/experience/' + (anchor ? '#experience-' + anchor : ''));
  } else if (section === 'projects' || section === 'work') {
    location.replace('/projects/' + (anchor ? '#' + (anchor.startsWith('item-') ? anchor : 'item-' + anchor) : ''));
  } else if (section === 'contact') {
    location.replace('/contact/');
  } else if (section === 'writing') {
    location.replace('https://errediemme.substack.com/');
  } else if (section.startsWith('item-')) {
    location.replace('/projects/#' + section);
  }
}

redirectLegacyLink();
addEventListener('hashchange', redirectLegacyLink);
