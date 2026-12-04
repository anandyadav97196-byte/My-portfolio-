document.addEventListener('DOMContentLoaded', () => {
  const copyBtn = document.getElementById('copyPhoneBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('8874847915');
        copyBtn.textContent = 'Copied!';
        setTimeout(() => (copyBtn.textContent = 'Copy'), 2000);
        if (window.showPortfolioToast) window.showPortfolioToast('Phone number 8874847915 copied!');
      } catch {
        if (window.showPortfolioToast) window.showPortfolioToast('Phone: 8874847915');
      }
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (!contactForm) return;

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const subject = document.getElementById('cSubject').value.trim();
    const message = document.getElementById('cMessage').value.trim();
    const status = document.getElementById('formStatus');

    if (!name || !email || !subject || !message) {
      status.textContent = 'Please fill out all fields.';
      return;
    }

    status.textContent = 'Sending message...';

    try {
      if (window.PortfolioCloud && window.PortfolioCloud.isConfigured) {
        await window.PortfolioCloud.saveContactMessage({ name, email, subject, message });
        status.textContent = 'Message saved! Opening email client as backup...';
      } else {
        status.textContent = 'Opening your email app...';
      }
    } catch {
      status.textContent = 'Opening your email app...';
    }

    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:anandyadav97196@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    contactForm.reset();
  });
});