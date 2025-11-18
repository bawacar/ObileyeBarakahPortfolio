document.addEventListener('DOMContentLoaded', function () {
  const forms = document.querySelectorAll('.emailjs-form');

  if (!forms.length) {
    return;
  }

  forms.forEach(form => {
    const serviceId = form.getAttribute('data-service-id');
    const templateId = form.getAttribute('data-template-id');
    const publicKey = form.getAttribute('data-public-key');

    if (!serviceId || !templateId || !publicKey) {
      console.warn('EmailJS form is missing configuration attributes.');
      return;
    }

    if (typeof emailjs !== 'undefined') {
      emailjs.init(publicKey);
    } else {
      console.error('EmailJS SDK not loaded. Please check the CDN script.');
      return;
    }

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      const loading = form.querySelector('.loading');
      const errorMessage = form.querySelector('.error-message');
      const sentMessage = form.querySelector('.sent-message');

      loading && loading.classList.add('d-block');
      errorMessage && errorMessage.classList.remove('d-block');
      sentMessage && sentMessage.classList.remove('d-block');

      emailjs.sendForm(serviceId, templateId, form)
        .then(() => {
          loading && loading.classList.remove('d-block');
          sentMessage && (sentMessage.innerHTML = 'Your message has been sent. Thank you!');
          sentMessage && sentMessage.classList.add('d-block');
          form.reset();
        })
        .catch(error => {
          loading && loading.classList.remove('d-block');
          if (errorMessage) {
            errorMessage.innerHTML = error.text || 'Failed to send message. Please try again later.';
            errorMessage.classList.add('d-block');
          }
          console.error('EmailJS error:', error);
        });
    });
  });
});

