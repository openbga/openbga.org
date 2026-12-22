// Show a different project screen on each visit, never the same one twice in a row.
(function () {
  const shots = [
    ['environmental-lims', 'Reviewing water results in OpenBGA Environmental LIMS'],
    ['veterinary-lims', 'The day’s work in OpenBGA Veterinary LIMS'],
    ['pathology-lims', 'Client organizations in OpenBGA Pathology LIMS'],
    ['clinical-research-lims', 'Checking a trial shipment in OpenBGA Clinical Research LIMS'],
    ['biorepository', 'Specimen custody records in OpenBGA Biorepository'],
    ['lab-ops', 'The service desk in OpenBGA Lab Ops'],
  ];
  let last = null;
  try { last = localStorage.getItem('last-shot'); } catch { /* storage is blocked */ }
  const choices = shots.filter(([name]) => name !== last);
  const [name, caption] = choices[Math.floor(Math.random() * choices.length)];
  try { localStorage.setItem('last-shot', name); } catch { /* storage is blocked */ }

  const image = new Image(1060, 800);
  image.alt = caption;
  image.src = `/img/projects/${name}.webp`;
  const text = document.createElement('figcaption');
  text.textContent = `${caption}, with demo data`;
  document.getElementById('shot').replaceChildren(image, text);
})();
