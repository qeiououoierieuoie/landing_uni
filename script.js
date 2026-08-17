document.addEventListener("DOMContentLoaded", function () {
  // === Mobile Nav Toggle ===
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
    const icon = menuToggle.querySelector("i");
    if (navLinks.classList.contains("active")) {
      icon.classList.remove("fa-bars");
      icon.classList.add("fa-xmark");
    } else {
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    }
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      const icon = menuToggle.querySelector("i");
      icon.classList.remove("fa-xmark");
      icon.classList.add("fa-bars");
    });
  });

  // === 1. Logika Carousel Hero Slider ===
  const next = document.querySelector(".next");
  const prev = document.querySelector(".prev");
  const sliderContainer = document.getElementById("sliderContainer");
  const slideList = document.getElementById("slideList");
  let autoPlayTimer = null;
  let isAnimating = false;

  function refreshAnimation() {
    const activeItem = slideList.children[1];
    if (!activeItem) return;
    const content = activeItem.querySelector(".content");
    if (content) {
      const newContent = content.cloneNode(true);
      content.parentNode.replaceChild(newContent, content);
    }
  }

  function nextSlide() {
    if (isAnimating) return;
    isAnimating = true;
    let items = slideList.querySelectorAll(".item");
    if (items.length > 0) {
      slideList.appendChild(items[0]);
      refreshAnimation();
    }
    setTimeout(() => {
      isAnimating = false;
    }, 600);
  }

  function prevSlide() {
    if (isAnimating) return;
    isAnimating = true;
    let items = slideList.querySelectorAll(".item");
    if (items.length > 0) {
      slideList.prepend(items[items.length - 1]);
      refreshAnimation();
    }
    setTimeout(() => {
      isAnimating = false;
    }, 600);
  }

  function startAutoPlay() {
    stopAutoPlay();
    autoPlayTimer = setInterval(nextSlide, 5000);
  }

  function stopAutoPlay() {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
    }
  }

  next.addEventListener("click", function () {
    nextSlide();
    startAutoPlay();
  });

  prev.addEventListener("click", function () {
    prevSlide();
    startAutoPlay();
  });

  sliderContainer.addEventListener("mouseenter", stopAutoPlay);
  sliderContainer.addEventListener("mouseleave", startAutoPlay);

  startAutoPlay();

  // === 2. Logika Horizontal Scroll Laptop & Mouse Drag/Wheel ===
  const scrollContainer = document.getElementById("productScrollContainer");
  const scrollLeftBtn = document.getElementById("scrollLeftBtn");
  const scrollRightBtn = document.getElementById("scrollRightBtn");

  // A. Tombol Panah Kiri & Kanan (Navigasi Laptop)
  scrollLeftBtn.addEventListener("click", () => {
    scrollContainer.scrollBy({ left: -300, behavior: "smooth" });
  });

  scrollRightBtn.addEventListener("click", () => {
    scrollContainer.scrollBy({ left: 300, behavior: "smooth" });
  });

  // B. Mouse Wheel Horizontal Scroll (Gulir Roda Mouse)
  scrollContainer.addEventListener("wheel", (e) => {
    e.preventDefault();
    scrollContainer.scrollLeft += e.deltaY;
  });

  // C. Drag to Scroll dengan Mouse (Geser Tahan Kursor Mouse)
  let isMouseDown = false;
  let startX, scrollLeftPos;

  scrollContainer.addEventListener("mousedown", (e) => {
    isMouseDown = true;
    startX = e.pageX - scrollContainer.offsetLeft;
    scrollLeftPos = scrollContainer.scrollLeft;
  });

  scrollContainer.addEventListener("mouseleave", () => {
    isMouseDown = false;
  });

  scrollContainer.addEventListener("mouseup", () => {
    isMouseDown = false;
  });

  scrollContainer.addEventListener("mousemove", (e) => {
    if (!isMouseDown) return;
    e.preventDefault();
    const x = e.pageX - scrollContainer.offsetLeft;
    const walk = (x - startX) * 1.5; // Kecepatan drag
    scrollContainer.scrollLeft = scrollLeftPos - walk;
  });

  // === 3. Logika Cyberpunk Scramble Text ===
  const cyberpunkChars =
    "@#$%-+=_~[]{}0123456789アイウエオカキクケコサシスセソ<>/\\|*!&";

  function scrambleElement(el) {
    if (el.dataset.scrambling === "true") return;
    el.dataset.scrambling = "true";

    const nodes = Array.from(el.childNodes);

    nodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        cyberpunkScramble(node);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        cyberpunkScramble(node.firstChild || node);
      }
    });
  }

  function cyberpunkScramble(node) {
    const originalText = node.textContent;
    const length = originalText.length;
    let obj = { progress: 0 };

    anime({
      targets: obj,
      progress: 100,
      duration: 1600,
      easing: "steps(35)",
      update: function () {
        const currentLength = Math.floor((obj.progress / 100) * length);
        let output = "";

        for (let i = 0; i < length; i++) {
          if (originalText[i] === " " || originalText[i] === "\n") {
            output += originalText[i];
          } else if (i < currentLength) {
            if (Math.random() < 0.08 && obj.progress < 85) {
              output +=
                cyberpunkChars[
                  Math.floor(Math.random() * cyberpunkChars.length)
                ];
            } else {
              output += originalText[i];
            }
          } else {
            output +=
              cyberpunkChars[Math.floor(Math.random() * cyberpunkChars.length)];
          }
        }
        node.textContent = output;
      },
      complete: function () {
        node.textContent = originalText;
      },
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          scrambleElement(entry.target);
        }
      });
    },
    { threshold: 0.25 },
  );

  document.querySelectorAll(".scramble-text").forEach((el) => {
    observer.observe(el);
  });
});
