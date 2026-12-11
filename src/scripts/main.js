'use strict';

const form = document.querySelector('.contacts__form');

form.addEventListener('submit', async(event) => {
  event.preventDefault();

  const formData = new FormData(form);

  try {
    await fetch(form.action || window.location.href, {
      method: 'POST',
      body: formData,
    });
  } catch (error) {
    throw new Error(`Form submission failed: ${error}`);
  }

  form.reset();
  window.location.hash = 'cart';
});
