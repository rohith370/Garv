// menubar script

$("#check").on("change", function () {
  $(".nav-links").toggleClass("active");

  if ($(".nav-links").hasClass("active")) {
    $("html").css("overflow-y", "hidden");
  } else {
    $("html").css("overflow-y", "auto");
  }
});
$(".nav-links li a").on("click", function () {
  if (window.innerWidth <= 768) {
    // Check if the screen width is 768px or less
    $("#check").prop("checked", false).trigger("change");
  }
});

$(window).on("scroll", function () {
  if ($(window).scrollTop() > 200) {
    $(".header").addClass("active");
  } else {
    $(".header").removeClass("active");
  }
});

//   banner swiper

const progressCircle = document.querySelector(".autoplay-progress svg");
const progressContent = document.querySelector(".autoplay-progress span");
var swiper = new Swiper(".mySwiper", {
  spaceBetween: 0,
  centeredSlides: true,
  loop: true,
  slidesPerView: 1,
  effect: "fade",
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  speed: 1000,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  on: {
    autoplayTimeLeft(s, time, progress) {
      progressCircle.style.setProperty("--progress", 1 - progress);
      progressContent.textContent = `${Math.ceil(time / 2000)}s`;
    },
  },
});


// Highlight 

new Swiper(".swiper-container", {
    slidesPerView: "auto",
    initialSlide: 2,
    speed: 1000,
    spaceBetween: 15,
    loop: true,
    centeredSlides: true,
    roundLengths: true,
    mousewheel: true,
    grabCursor: true,
    pagination: {
        el: ".swiper-pagination",
        clickable: true
    }
});



// master plan 
var swiper = new Swiper(".masterPlan", {
  speed: 1000,
  loop: true,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
    renderBullet: function (index, className) {
      return '<span class="' + className + '">' + (index + 1) + "</span>";
    },
  },
});



// gallery 

var swiper = new Swiper(".Gallery", {
  loop: true,
  speed: 1300, // Adjust speed for smoother transitions
  spaceBetween: 20,
  pagination: {
    el: ".swiper-pagination",
    type: "fraction",
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {
    600: {
      slidesPerView: 1,
    },

    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3,
    },
  },
});

// Scroll reveal animation for headings and cards
(function () {
  const revealOptions = {
    threshold: 0.18,
    rootMargin: '0px 0px -10% 0px',
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const target = entry.target;
      const delay = target.dataset.wowDelay || 0;
      target.style.setProperty('--wow-delay', `${delay}s`);
      target.classList.add('is-visible');
      observer.unobserve(target);
    });
  }, revealOptions);

  document.querySelectorAll('.wow-heading, .wow-card').forEach((element, index) => {
    if (element.classList.contains('wow-card') && !element.dataset.wowDelay) {
      element.dataset.wowDelay = (index * 0.12).toFixed(2);
    }
    revealObserver.observe(element);
  });
})();

// Read more functionality for speaker descriptions
document.addEventListener("DOMContentLoaded", function () {
  const descriptions = document.querySelectorAll(".prof-desc");

  function updateReadMoreButtons() {
    // First, find and remove all existing read-more buttons to start fresh
    document.querySelectorAll(".btn-read-more").forEach(btn => btn.remove());

    descriptions.forEach(function (desc) {
      // If the element is currently hidden (e.g. in a non-active tab), we skip it.
      // When its tab is shown, this function will be called again and we can process it then.
      if (desc.offsetParent === null) {
        return;
      }

      // Temporarily remove classes to measure the natural wrap state
      desc.classList.remove("collapsed", "expanded");

      const computedStyle = window.getComputedStyle(desc);
      let lineHeight = parseFloat(computedStyle.lineHeight);
      
      // Fallback if line-height is not a valid number (e.g., 'normal')
      if (isNaN(lineHeight)) {
        const fontSize = parseFloat(computedStyle.fontSize) || 12;
        lineHeight = fontSize * 1.5;
      }

      // The actual clientHeight of the text element in its natural state
      const clientHeight = desc.clientHeight;

      // If clientHeight is strictly greater than 1.2 times a single line's height,
      // it means the text spans more than one line.
      if (clientHeight > lineHeight * 1.2) {
        desc.classList.add("collapsed");

        const btn = document.createElement("button");
        btn.className = "btn-read-more";
        btn.textContent = "Read More";

        btn.addEventListener("click", function () {
          desc.classList.toggle("expanded");
          desc.classList.toggle("collapsed");
          if (desc.classList.contains("expanded")) {
            btn.textContent = "Read Less";
          } else {
            btn.textContent = "Read More";
          }
        });
        desc.after(btn);
      }
    });
  }

  // Initial calculation on DOM content loaded
  updateReadMoreButtons();

  // Run on window load to ensure custom fonts are loaded (which can change wrapping)
  window.addEventListener("load", updateReadMoreButtons);

  // Recalculate on window resize to dynamically update based on new layouts
  window.addEventListener("resize", updateReadMoreButtons);

  // Recalculate when Bootstrap tabs are switched so that newly visible elements are handled
  document.querySelectorAll('button[data-bs-toggle="pill"], a[data-bs-toggle="pill"], button[data-bs-toggle="tab"], a[data-bs-toggle="tab"]').forEach(tabEl => {
    tabEl.addEventListener('shown.bs.tab', function () {
      updateReadMoreButtons();
    });
  });
});




