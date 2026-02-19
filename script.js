document.addEventListener("DOMContentLoaded", () => {
  gsap.registerPlugin(ScrollTrigger);

  // Video on scroll (first execution)
  const scrollVideo = document.getElementById("scroll-video");
  ScrollTrigger.create({
    trigger: '#new',
    start: "top top",
    onEnter: () => scrollVideo.play(),
  });
  
  // Video on hover
  const videos = document.querySelectorAll(".on-hover-video");

  videos.forEach((video) => {
    video.addEventListener("mouseover", function () {
      this.play();
    });
    video.addEventListener("mouseleave", function () {
      this.pause();
    });
  });

  // Animations on scroll

  const image = document.querySelector(".image.scroll-trigger");
  const imageText = image.querySelector(".image-text");
  console.log(imageText);
  ScrollTrigger.create({
    trigger: image,
    start: "top top+=30",
    end: () => (image.offsetHeight - imageText.offsetHeight) / 2 - 40 + "px",
    pin: imageText,
    invalidateOnRefresh: true,
  });

  const video = document.querySelector(".video.scroll-trigger");
  const videoImageText = video.querySelector(".image-text");
  ScrollTrigger.create({
    trigger: video,
    start: "top top+=30",
    end: () =>
      (video.offsetHeight - videoImageText.offsetHeight) / 2 - 40 + "px",
    pin: videoImageText,
  });

  // Scroll banner
  function setupInfiniteBanner() {
    const track = document.querySelector(".banner-track");
    const items = track.querySelectorAll(".banner-item");

    items.forEach((item) => {
      for (let i = 0; i < 3; i++) {
        track.appendChild(item.cloneNode(true));
      }
    });
  }

  function startBannerAnimation() {
    gsap.to(".banner-track", {
      xPercent: -25,
      duration: 8,
      ease: "none",
      repeat: -1,
    });
  }

  setupInfiniteBanner();
  startBannerAnimation();

  // FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const header = item.querySelector(".faq-header");

    header.addEventListener("click", () => {
      const isActive = item.classList.contains("active");
      const content = item.querySelector(".faq-content");

      faqItems.forEach((i) => {
        i.classList.remove("active");
        i.querySelector(".faq-content").style.maxHeight = "0px";
      });

      if (!isActive) {
        content.style.maxHeight = content.scrollHeight + "px";
        item.classList.add("active");
      }
    });
  });
});

// Custom select
document.querySelectorAll('.custom-select-wrapper').forEach(wrapper => {
    const display = wrapper.querySelector('.select-display');
    const dropdown = wrapper.querySelector('.select-dropdown');
    const hiddenInput = wrapper.parentNode.querySelector('input[type="hidden"]');
    const label = wrapper.parentNode.querySelector('.select-label');
    

    display.addEventListener('click', () => {
      const isOpen = wrapper.classList.contains('open');
      
      document.querySelectorAll('.custom-select-wrapper.open').forEach(w => {
        w.classList.remove('open');
      });
      
      if (!isOpen) {
        wrapper.classList.add('open');
        dropdown.focus();
      }
    });
    
    dropdown.querySelectorAll('li').forEach(option => {
      option.addEventListener('click', () => {
        const value = option.dataset.value;
        const text = option.textContent;
        
        wrapper.dataset.value = value;
        wrapper.querySelector('.select-placeholder').textContent = text;
        hiddenInput.value = value;
        
        wrapper.classList.add('filled');
        wrapper.classList.remove('open');
        
        dropdown.querySelectorAll('li').forEach(li => li.classList.remove('selected'));
        option.classList.add('selected');
      });
    });

    document.addEventListener('click', (e) => {
      if (!wrapper.contains(e.target)) {
        wrapper.classList.remove('open');
      }
    });
  });
  
  