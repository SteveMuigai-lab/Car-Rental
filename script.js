 (function() {
    // DOM elements
    const heroExploreBtn = document.getElementById('heroExploreBtn');
    const bookButtons = document.querySelectorAll('.btn-book');
    const finalBookBtn = document.getElementById('finalBookBtn');
    const userName = document.getElementById('userName');
    const pickupCity = document.getElementById('pickupCity');
    const carSelect = document.getElementById('carSelect');
    const liveMessageDiv = document.getElementById('liveMessage');

    function showMessage(text, isSuccess = true) {
      if (!liveMessageDiv) return;
      liveMessageDiv.textContent = text;
      liveMessageDiv.style.backgroundColor = isSuccess ? '#d4a017' : '#b22222';
      liveMessageDiv.style.color = '#1e1e1e';
      setTimeout(() => {
        liveMessageDiv.textContent = '';
        liveMessageDiv.style.backgroundColor = '#d4a017';
      }, 5000);
    }

    // Hero button
    heroExploreBtn.addEventListener('click', function(e) {
      e.preventDefault();
      const widget = document.getElementById('bookingWidget');
      if (widget) {
        widget.scrollIntoView({ behavior: 'smooth', block: 'center' });
        showMessage('✨ Karibu! complete booking below ✨', true);
      }
    });

    // Book buttons
    bookButtons.forEach(btn => {
      btn.addEventListener('click', function(e) {
        const card = this.closest('.car-card');
        if (!card) return;
        const model = card.dataset.model || card.querySelector('h3')?.innerText || 'classic';
        if (carSelect) {
          let optionFound = false;
          for (let opt of carSelect.options) {
            if (opt.text.toLowerCase().includes(model.toLowerCase()) || model.toLowerCase().includes(opt.text.toLowerCase())) {
              carSelect.value = opt.value;
              optionFound = true;
              break;
            }
          }
          if (!optionFound && carSelect.options.length > 0) {
            carSelect.selectedIndex = 0;
          }
        }
        document.getElementById('bookingWidget')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        showMessage(`✋ ${model} selected — just enter your name and book!`, true);
      });
    });

    // Final booking
    finalBookBtn.addEventListener('click', function() {
      const name = userName.value.trim();
      if (!name) {
        showMessage('❗tafadhali ingiza jina lako (enter your name)', false);
        userName.focus();
        return;
      }
      const city = pickupCity.value;
      const car = carSelect.value;
      const msg = `🚀 Asante sana ${name}! Your ${car} is reserved in ${city}. We'll call to confirm. 🇰🇪`;
      showMessage(msg, true);
    });

    // Feature tips
    document.querySelectorAll('.feature-item').forEach(item => {
      item.addEventListener('click', () => {
        showMessage('💡 Ask about our driver-guided safari packages!', true);
      });
    });

    window.addEventListener('load', function() {
      console.log('Savannah Classic ready — mobile optimized!');
    });
  })();