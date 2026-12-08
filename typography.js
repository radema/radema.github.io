// Owner-selected typography; comparison lives in the separate baseline preview.
document.documentElement.dataset.type='C';
document.fonts.ready.then(()=>{colors();resize()});
