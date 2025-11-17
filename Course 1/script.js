// script.js - Unmute Minds interactions: video modal + lightbox
document.addEventListener('DOMContentLoaded', () => {
  // Video modal
  const playBtn = document.getElementById('play-btn');
  const videoModal = document.getElementById('video-modal');
  const modalVideo = document.getElementById('modal-video');
  const closeVideo = document.getElementById('close-video');

  if(playBtn){
    playBtn.addEventListener('click', () => {
      videoModal.style.display = 'flex';
      if(modalVideo){
        modalVideo.play();
      }
    });
  }
  if(closeVideo){
    closeVideo.addEventListener('click', () => {
      if(modalVideo){
        modalVideo.pause();
        modalVideo.currentTime = 0;
      }
      videoModal.style.display = 'none';
    });
  }

  // Lightbox - open image or video in modal
  const lbOverlay = document.getElementById('lb-overlay');
  const lbContent = document.getElementById('lb-content');
  const lbClose = document.getElementById('lb-close');

  function openLightbox(src, type = 'image', alt = ''){
    lbContent.innerHTML = ''; // clear
    if(type === 'image'){
      const img = document.createElement('img');
      img.src = src;
      img.alt = alt || 'Gallery image';
      lbContent.appendChild(img);
    } else if(type === 'video'){
      const vid = document.createElement('video');
      vid.src = src;
      vid.controls = true;
      vid.autoplay = true;
      lbContent.appendChild(vid);
    }
    lbOverlay.style.display = 'flex';
  }

  // attach click handlers to media thumbs
  document.querySelectorAll('.media-thumb[data-src]').forEach(el => {
    el.addEventListener('click', () => {
      const src = el.getAttribute('data-src');
      const type = el.getAttribute('data-type') || 'image';
      openLightbox(src, type, el.getAttribute('data-alt') || '');
    });
  });

  if(lbClose){
    lbClose.addEventListener('click', () => {
      lbOverlay.style.display = 'none';
      lbContent.innerHTML = '';
    });
  }

  // close lightbox on overlay click (but not when clicking the content)
  if(lbOverlay){
    lbOverlay.addEventListener('click', (e) => {
      if(e.target === lbOverlay){
        lbOverlay.style.display = 'none';
        lbContent.innerHTML = '';
      }
    });
  }

  // Basic nav toggle (optional)
  const navToggle = document.getElementById('nav-toggle');
  if(navToggle){
    navToggle.addEventListener('click', () => {
      const nav = document.getElementById('main-nav');
      nav.classList.toggle('open');
    });
  }
});
