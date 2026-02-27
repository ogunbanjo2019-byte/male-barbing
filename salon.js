
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  document.querySelector('.btn-book').addEventListener('click', function() {
    const name = document.querySelector('input[placeholder="John"]').value;
    if(name.trim()) {
      this.textContent = '✓ Booking Confirmed!';
      this.style.boxShadow = '0 0 30px rgba(0,201,167,0.5)';
      setTimeout(() => { this.textContent = 'Confirm Booking'; this.style.boxShadow = ''; }, 3000);
    } else {
      this.textContent = 'Please enter your name';
      this.style.background = '#e74c3c';
      setTimeout(() => { this.textContent = 'Confirm Booking'; this.style.background = ''; }, 2000);
    }
  });