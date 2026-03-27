// Seleção dos elementos usados pelo slider
const track = document.querySelector('.slider-track');
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

// Controle do slide atual e do autoplay
let currentIndex = 0;
let autoSlide;

// Atualiza a posição do slider e o dot ativo
function updateSlider(index) {
  track.style.transform = `translateX(-${index * 100}%)`;

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
}

// Avança automaticamente para o próximo slide
function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  updateSlider(currentIndex);
}

// Inicia a troca automática a cada 7 segundos
function startAutoSlide() {
  autoSlide = setInterval(nextSlide, 7000);
}

// Reinicia o tempo do autoplay após clique manual
function resetAutoSlide() {
  clearInterval(autoSlide);
  startAutoSlide();
}

// Permite navegação manual pelas bolinhas
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentIndex = index;
    updateSlider(currentIndex);
    resetAutoSlide();
  });
});

// Liga o slider quando a página carrega
updateSlider(currentIndex);
startAutoSlide();