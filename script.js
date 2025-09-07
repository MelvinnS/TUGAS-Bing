window.onload = () => {
  const transition = document.querySelector('.page-transition');
  setTimeout(() => {
    transition.classList.add('hide');
  }, 200);

  const container = document.querySelector('.container');
  const musicControls = document.querySelector('.music-controls');
  const slides = document.querySelectorAll('.slide');
  let current = 0;

  // Tombol
  const nextButton = document.querySelector('.next');
  const prevButton = document.querySelector('.prev');

  // Animasi teks & musik
  setTimeout(() => container.classList.add('loaded'), 1000);
  setTimeout(() => container.classList.add('show-desc'), 2000);
  setTimeout(() => musicControls.classList.add('show'), 2500);

  // Fungsi update slide
  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.remove('active', 'next', 'prev');
      if (i === index) {
        slide.classList.add('active');
      } else if (i === (index + 1) % slides.length) {
        slide.classList.add('next');
      } else if (i === (index - 1 + slides.length) % slides.length) {
        slide.classList.add('prev');
      }
    });
  }

  // Set awal
  showSlide(current);

  // Auto ganti foto tiap 4 detik
  setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, 4000);

  // Tombol next: pindah ke halaman 4middle.html dengan animasi transisi
  nextButton.addEventListener('click', () => {
    transition.classList.remove('hide'); // tampilkan overlay
    setTimeout(() => {
      window.location.href = '4middle.html';
    }, 500); // tunggu 0.5 detik sebelum pindah
  });

  // Tombol prev: ganti slide sebelumnya
  prevButton.addEventListener('click', () => {
    current = (current - 1 + slides.length) % slides.length;
    showSlide(current);
  });
};


const finishButton = document.querySelector('.finish-btn');

finishButton.addEventListener('click', () => {
  const transition = document.querySelector('.page-transition');
  transition.classList.remove('hide'); // tampilkan overlay
  setTimeout(() => {
    window.location.href = '5thanks.html'; // ganti dengan nama file target
  }, 500); // tunggu animasi 0.5 detik
});
