// Gallery: native dialog supports Escape and keyboard focus.
const viewer = document.querySelector('#viewer');
if (viewer) {
  let opener;
  document.querySelectorAll('.thumb').forEach(button => {
    button.addEventListener('click', () => {
      opener = button;
      document.querySelector('#viewer-title').textContent = button.dataset.title;
      const image = document.querySelector('#large-image');
      image.src = button.dataset.image;
      image.alt = button.dataset.title + ' illustration';
      viewer.showModal();
    });
  });
  document.querySelector('#close-viewer').addEventListener('click', () => viewer.close());
  viewer.addEventListener('close', () => opener?.focus());
}
// Demonstration only: no network request or storage.
const form = document.querySelector('#repair-form');
if (form) {
  const feedback = document.querySelector('#feedback');
  form.addEventListener('invalid', () => {
    feedback.textContent = 'Please correct the highlighted field.';
    feedback.classList.add('error');
  }, true);
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (form.elements.name.value.trim().length < 2 || form.elements.message.value.trim().length < 10) {
      feedback.textContent = 'Enter a name of at least two characters and a description of at least ten characters.';
      feedback.classList.add('error');
      return;
    }
    feedback.classList.remove('error');
    feedback.textContent = 'Enquiry validated successfully. No information was sent or stored.';
    form.reset();
  });
}
