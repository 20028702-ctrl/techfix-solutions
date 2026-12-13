
// Interactive image gallery
const viewer = document.querySelector('#viewer');

if (viewer) {
    let opener;

    document.querySelectorAll('.thumb').forEach(button => {
        button.addEventListener('click', () => {
            opener = button;

            document.querySelector('#viewer-title').textContent =
                button.dataset.title;

            const image = document.querySelector('#large-image');

            image.src = button.dataset.image;
            image.alt = button.dataset.title + ' illustration';

            viewer.showModal();
        });
    });

    // Close button
    document.querySelector('#close-viewer').addEventListener('click', () => {
        viewer.close();
    });

    // Close gallery using Escape key
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && viewer.open) {
            event.preventDefault();
            viewer.close();
        }
    });

    // Close gallery by clicking outside the image dialog
    viewer.addEventListener('click', event => {
        if (event.target === viewer) {
            viewer.close();
        }
    });

    // Restore keyboard focus
    viewer.addEventListener('close', () => {
        opener?.focus();
    });
}

// Contact form validation
// No information is sent or stored.
const form = document.querySelector('#repair-form');

if (form) {
    const feedback = document.querySelector('#feedback');

    form.addEventListener('invalid', () => {
        feedback.textContent = 'Please correct the highlighted field.';
        feedback.classList.add('error');
    }, true);

    form.addEventListener('submit', event => {
        event.preventDefault();

        if (
            form.elements.name.value.trim().length < 2 ||
            form.elements.message.value.trim().length < 10
        ) {
            feedback.textContent =
                'Enter a name of at least two characters and a description of at least ten characters.';

            feedback.classList.add('error');
            return;
        }

        feedback.classList.remove('error');

        feedback.textContent =
            'Enquiry validated successfully. No information was sent or stored.';

        form.reset();
    });
}
