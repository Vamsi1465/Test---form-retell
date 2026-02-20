document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('basicForm');
  const submitBtn = document.getElementById('submitBtn');
  const successMsg = document.getElementById('successMsg');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Disable button and show loading state
    const originalBtnText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;
    successMsg.style.display = 'none';

    // Collect form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    try {
      // Send data to webhook
      const response = await fetch('https://n8n.srv1011051.hstgr.cloud/webhook/dc7ad270-35d4-4859-8c11-aa338c210c7d', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        form.reset();
        successMsg.textContent = 'Message sent successfully!';
        successMsg.style.color = 'var(--success)';
        successMsg.style.background = 'rgba(16, 185, 129, 0.1)';
        successMsg.style.borderColor = 'rgba(16, 185, 129, 0.2)';
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error:', error);
      successMsg.textContent = 'Error sending message. Please try again.';
      successMsg.style.color = 'var(--error)';
      successMsg.style.background = 'rgba(239, 68, 68, 0.1)';
      successMsg.style.borderColor = 'rgba(239, 68, 68, 0.2)';
    } finally {
      submitBtn.textContent = originalBtnText;
      submitBtn.disabled = false;
      successMsg.style.display = 'block';

      // Hide message after 5 seconds
      setTimeout(() => {
        successMsg.style.display = 'none';
      }, 5000);
    }
  });


  // Basic input validation styling (optional improvement)
  const inputs = form.querySelectorAll('input');
  inputs.forEach(input => {
    input.addEventListener('invalid', () => {
      input.classList.add('error');
    });
    
    input.addEventListener('input', () => {
      if (input.validity.valid) {
        input.classList.remove('error');
      }
    });
  });
});
