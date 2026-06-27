const filterButtons = document.querySelectorAll(".filter-buttons button");
const filterableCards = document.querySelectorAll(".filterable-cards .card");
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxVideo = document.getElementById('lightbox-video');
const lightboxClose = document.querySelector('.lightbox-close');

// Filter cards
const filterCards = e => {
  const activeBtn = document.querySelector(".filter-buttons .active");
  if (activeBtn) activeBtn.classList.remove("active");
  e.target.classList.add("active");

  const filterName = e.target.dataset.name;
  filterableCards.forEach(card => {
    const match = card.dataset.name === filterName || filterName === "all";
    if (match) {
      card.classList.remove("hide");
    } else {
      card.classList.add("hide");
    }
  });
};

// Lightbox
function openLightbox(media) {
  if (media.tagName === 'VIDEO') {
    lightboxVideo.src = media.src;
    lightboxVideo.style.display = 'block';
    lightboxImg.style.display = 'none';
  } else {
    lightboxImg.src = media.src;
    lightboxImg.style.display = 'block';
    lightboxVideo.style.display = 'none';
  }
  lightbox.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  lightbox.classList.remove('open');
  lightboxVideo.pause();
  lightboxVideo.style.display = 'none';
  lightboxImg.style.display = 'none';
  document.body.style.overflow = '';
}

// Events
filterButtons.forEach(button => button.addEventListener("click", filterCards));
lightboxClose.addEventListener('click', closeLightbox);
lightbox.addEventListener('click', e => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && lightbox.classList.contains('open')) closeLightbox();
});