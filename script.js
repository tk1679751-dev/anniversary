const PHOTOS = [
  { src: 'couple/1000000099.jpg', caption: 'Every moment with you feels like a dream' },
  { src: 'couple/1000000130.jpg', caption: 'Two hearts, one beautiful story' },
  { src: 'couple/1000000837.jpg', caption: 'You are my favorite hello' },
  { src: 'couple/1000001721.jpg', caption: 'Laughing together, loving forever' },
  { src: 'couple/1000002537.jpg', caption: 'My safe place is always with you' },
  { src: 'couple/1000002560.jpg', caption: 'Every day I fall for you again' },
  { src: 'couple/1000002566.jpg', caption: 'Adventures are better with you' },
  { src: 'couple/1000003107.jpg', caption: 'You make ordinary moments magical' },
  { src: 'couple/1000003256.jpg', caption: 'Side by side, hand in hand' },
  { src: 'couple/1000003438.jpg', caption: 'My heart chose you' },
  { src: 'couple/1000003745.jpg', caption: 'Together is my favorite place' },
  { src: 'couple/1000003860.jpg', caption: 'Two years of pure happiness' },
  { src: 'couple/1000004036.jpg', caption: 'You are my sunshine' },
  { src: 'couple/1000004048.jpg', caption: 'Love looks good on us' },
  { src: 'couple/1000004058.jpg', caption: 'Forever starts with us' },
  { src: 'couple/1000004062.jpg', caption: 'My favorite person in the world' },
  { src: 'couple/1000004066.jpg', caption: 'Building memories together' },
  { src: 'couple/1000004382.jpg', caption: 'You and me against the world' },
  { src: 'couple/1000004826.jpg', caption: 'Smiles that never fade' },
  { src: 'couple/1000004897.jpg', caption: 'Love grows stronger every day' },
  { src: 'couple/1000008958.jpg', caption: 'Cherishing every second' },
  { src: 'couple/1000008984.jpg', caption: 'Our love story continues' },
  { src: 'couple/1000009215.jpg', caption: 'Happiness is being with you' },
  { src: 'couple/1000009233.jpg', caption: 'Two years down, forever to go' },
  { src: 'couple/1000009248.jpg', caption: 'You complete me' },
  { src: 'couple/1000009253.jpg', caption: 'My love, my best friend' },
  { src: 'couple/1000009603.jpg', caption: "Here's to us â€” always" },
];

const ANNIVERSARY_DATE = new Date('2024-05-20T00:00:00');

let currentSlide = 0;
let autoplayTimer = null;
let isPlaying = false;

const audio = document.getElementById('bg-music');
const musicBtn = document.getElementById('music-btn');
const musicHint = document.getElementById('music-hint');
const track = document.getElementById('slider-track');
const dotsContainer = document.getElementById('slider-dots');
const counterEl = document.getElementById('slide-counter');

function buildSlider() {
  PHOTOS.forEach((photo, i) => {
    const slide = document.createElement('div');
    slide.className = 'slide';
    slide.innerHTML = `
      <img src="${photo.src}" alt="Memory ${i + 1}" loading="${i < 3 ? 'eager' : 'lazy'}">
      <div class="slide-caption">${photo.caption}</div>
    `;
    track.appendChild(slide);

    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });
}

function goToSlide(index) {
  currentSlide = ((index % PHOTOS.length) + PHOTOS.length) % PHOTOS.length;
  track.style.transform = `translateX(-${currentSlide * 100}%)`;

  document.querySelectorAll('.dot').forEach((d, i) => {
    d.classList.toggle('active', i === currentSlide);
  });

  counterEl.textContent = `${currentSlide + 1} / ${PHOTOS.length}`;
  resetAutoplay();
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function resetAutoplay() {
  clearInterval(autoplayTimer);
  autoplayTimer = setInterval(nextSlide, 4500);
}

document.getElementById('btn-prev').addEventListener('click', prevSlide);
document.getElementById('btn-next').addEventListener('click', nextSlide);

let touchStartX = 0;
track.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
track.addEventListener('touchend', (e) => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : prevSlide();
});

function toggleMusic() {
  if (isPlaying) {
    audio.pause();
    musicBtn.classList.remove('playing');
    musicBtn.innerHTML = '&#9835;';
    musicBtn.title = 'Play music';
  } else {
    audio.play().catch(() => {});
    musicBtn.classList.add('playing');
    musicBtn.innerHTML = '&#9834;';
    musicBtn.title = 'Pause music';
  }
  isPlaying = !isPlaying;
  musicHint.classList.remove('show');
}

musicBtn.addEventListener('click', toggleMusic);

document.addEventListener('click', function startMusicOnce() {
  if (!isPlaying) {
    audio.play().then(() => {
      isPlaying = true;
      musicBtn.classList.add('playing');
      musicBtn.innerHTML = '&#9834;';
      musicHint.classList.remove('show');
    }).catch(() => {});
  }
  document.removeEventListener('click', startMusicOnce);
}, { once: false });

setTimeout(() => musicHint.classList.add('show'), 1500);
setTimeout(() => musicHint.classList.remove('show'), 5000);

function updateCounter() {
  const now = new Date();
  const diff = now - ANNIVERSARY_DATE;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById('days').textContent = days;
  document.getElementById('hours').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
  document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
}

function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.classList.contains('timeline-item')) {
          entry.target.classList.add('visible');
        }
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal, .timeline-item').forEach(el => observer.observe(el));
}

function initHearts() {
  const canvas = document.getElementById('hearts-canvas');
  const ctx = canvas.getContext('2d');
  let hearts = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Heart {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + 20;
      this.size = Math.random() * 14 + 6;
      this.speed = Math.random() * 0.8 + 0.3;
      this.opacity = Math.random() * 0.3 + 0.1;
      this.wobble = Math.random() * 2;
      this.wobbleSpeed = Math.random() * 0.02 + 0.01;
    }
    update() {
      this.y -= this.speed;
      this.x += Math.sin(this.y * this.wobbleSpeed) * this.wobble;
      if (this.y < -20) this.reset();
    }
    draw() {
      ctx.save();
      ctx.globalAlpha = this.opacity;
      ctx.fillStyle = '#e8a0bf';
      ctx.font = `${this.size}px serif`;
      ctx.fillText('â™¥', this.x, this.y);
      ctx.restore();
    }
  }

  for (let i = 0; i < 25; i++) {
    const h = new Heart();
    h.y = Math.random() * canvas.height;
    hearts.push(h);
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hearts.forEach(h => { h.update(); h.draw(); });
    requestAnimationFrame(animate);
  }
  animate();
}

buildSlider();
goToSlide(0);
resetAutoplay();
updateCounter();
setInterval(updateCounter, 1000);
initReveal();
initHearts();
