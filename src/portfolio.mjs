import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import velpetImage from "./assets/projects/Velpet/Velpet-imagen.webp";
import velpetImage2 from "./assets/projects/Velpet/Velpet-ecomerce.webp";
import perfomanceImage from "./assets/images/perfomance.webp";
import dashboardImage from "./assets/projects/Dashboards/Dashboard.webp";
import dashboardImage2 from "./assets/projects/Dashboards/Dashboard-2.webp";
const portfolio = import.meta.env.BASE_URL + "og-img.webp";

gsap.registerPlugin(ScrollTrigger);

const twoDigits = value => String(value).padStart(2, "0");

// ==========================================
// 01. NAVIGATION
// ==========================================

function initNavigation() {

  const scrollNavbar = document.querySelector("[data-navbar]");

  function updateNavbar() {
    scrollNavbar.classList.toggle(
      "scrolled",
      window.scrollY > 50
    );
  }

  window.addEventListener("scroll", updateNavbar, {
    passive: true
  });

  updateNavbar();

  const navbarLinks = scrollNavbar.querySelectorAll(
    'a[href^="#"]'
  );

  function activateNavLink(activeLink) {

    navbarLinks.forEach(link => {
      link.removeAttribute("aria-current");
    });

    activeLink.setAttribute("aria-current", "location");
  }

  navbarLinks.forEach(link => {

    const section = document.getElementById(
      link.hash.slice(1)
    );

    if (!section) return;

    ScrollTrigger.create({
      trigger: section,
      start: "top 40%",
      end: "bottom 40%",
      onEnter: () => activateNavLink(link),
      onEnterBack: () => activateNavLink(link)
    });

  });
}


// ==========================================
// 02. INTRODUCTION ANIMATION
// ==========================================

function initIntroduction() {

  const intro = document.querySelector(
    ".introduction-animation"
  );

  const introTitle = document.querySelector(".anima-int");
  const blur = document.querySelector(".blur");
  const loader = document.querySelector(".int-loader");
  const bar = document.querySelectorAll(".bar");

  const loaderWords = document.querySelectorAll(
    ".loader-word"
  );

  const loaderCounter = document.querySelector(
    ".loader-counter"
  );

  const progress = {
    value: 0
  };

  const tl = gsap.timeline();


  // SCENE 1 - INITIAL TITLE

  tl.addLabel("scene1");

  tl.fromTo(
    introTitle,
    {
      opacity: 0,
      letterSpacing: "0.15em"
    },
    {
      opacity: 1,
      letterSpacing: "0em",
      ease: "power3.out",
      duration: 1
    },
    "scene1+=0.2"
  );

  tl.fromTo(
    blur,
    {
      opacity: 0,
      scale: 0.3
    },
    {
      opacity: 1,
      scale: 1.3,
      ease: "power3.out",
      duration: 0.25
    },
    "scene1+=0.5"
  );


  // SCENE 2 - TITLE TRANSITION

  tl.addLabel("scene2");

  tl.to(blur, {
    opacity: 0,
    scale: 1,
    duration: 0.2,
    ease: "sine.inOut"
  });

  tl.to(
    introTitle,
    {
      opacity: 0
    },
    "scene2"
  );

  tl.fromTo(
    loader,
    {
      opacity: 0
    },
    {
      opacity: 1
    },
    "scene2+=0.2"
  );


  // SCENE 3 - LOADING ANIMATION

  tl.addLabel("scene3");

  tl.set(
    loaderWords,
    {
      opacity: 0.25
    },
    "scene3"
  );

  tl.fromTo(
    bar,
    {
      scaleY: 0
    },
    {
      scaleY: 1,
      duration: 0.6,
      stagger: index => Math.floor(index / 2) * 0.35,
      ease: "power2.out"
    },
    "scene3"
  );

  const loadingDuration = tl.recent().totalDuration();

  const wordInterval =
    (loadingDuration - 0.2) / loaderWords.length;

  for (let i = 0; i < loaderWords.length; i++) {

    tl.to(
      loaderWords[i],
      {
        color: "#65d9f5",
        opacity: 1,
        x: 60,
        scale: 1.06,
        "--indicator": 1,
        textShadow: "0 0 25px #65d9f570",
        duration: 0.2,
        ease: "power3.out"
      },
      `scene3+=${i * wordInterval}`
    );

    tl.to(
      loaderWords[i],
      {
        color: "#f4f6fa",
        opacity: 0.65,
        x: 0,
        scale: 1,
        "--indicator": 0,
        textShadow: "0 0 0px transparent",
        duration: 0.2,
        ease: "power2.inOut"
      },
      `scene3+=${(i + 1) * wordInterval}`
    );

  }


  // LOADING COUNTER

  tl.to(
    progress,
    {
      value: 100,
      duration: loadingDuration,
      ease: "none",

      snap: {
        value: 1
      },

      onUpdate: () => {
        loaderCounter.textContent =
          `${twoDigits(progress.value)}%`;
      }
    },
    "scene3"
  );


  // PROGRESS BAR

  tl.fromTo(
    ".progress-fill",
    {
      scaleX: 0
    },
    {
      scaleX: 1,
      duration: loadingDuration,
      ease: "none"
    },
    "<"
  );


  // SCENE 4 - DIGITAL COLLAPSE

  tl.addLabel("scene4", "+=0.05");

  tl.set(
    ".int-container",
    {
      display: "none"
    },
    "scene4"
  );

  tl.set(
    intro,
    {
      background: "#090e19",
      clipPath: "inset(0% 0% 0% 0%)"
    },
    "scene4"
  );


  // Zoom out

  tl.to(
    loader,
    {
      scale: 0.7,
      duration: 0.45,
      ease: "power3.inOut"
    },
    "scene4"
  );


  // Digital collapse

  tl.addLabel("collapse");

  tl.to(
    loader,
    {
      opacity: 0,
      duration: 0.3,
      ease: "power2.in"
    },
    "collapse"
  );

  tl.to(
    intro,
    {
      clipPath: "inset(49.8% 0% 49.8% 0%)",
      duration: 0.4,
      ease: "power4.inOut"
    },
    "collapse"
  );


  // Digital signal

  tl.addLabel("signal");

  tl.set(
    intro,
    {
      backgroundColor: "transparent",
      clipPath: "none"
    },
    "signal"
  );

  tl.set(
    ".digital-signal",
    {
      autoAlpha: 1,
      scaleX: 1
    },
    "signal"
  );

  tl.to(".digital-signal", {
    scaleX: 0,
    duration: 0.65,
    ease: "power3.inOut"
  });


  // Finish introduction

  tl.set(intro, {
    display: "none"
  });


  // Floating dashboard

  gsap.to(".hero-image", {
    y: -15,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

}


// ==========================================
// 03. RESPONSIVE SCROLL ANIMATIONS
// ABOUT ME & SKILLS
// ==========================================

function initReveals() {

  const portfolioReveals = gsap.matchMedia();

  portfolioReveals.add(
    {
      compact: "(max-width: 900px)",
      all: "all",
      reduced: "(prefers-reduced-motion: reduce)"
    },

    ({ conditions }) => {

      if (conditions.reduced) return;


      // MOBILE & TABLET ANIMATIONS

      if (conditions.compact) {

        const targets = [
          "#about-me .about-portrait",
          "#about-me .about-tag",
          "#about-me .about-title",
          "#about-me .about-info > p",
          "#about-me .about-extraInfo",
          "#about-me .about-me-button-container",
          "#about-me .pillar",
          "#skills .skills-header",
          "#skills .grid-subtitle",
          "#skills .skill-wrapper"
        ];

        document.querySelectorAll(targets.join(","))
          .forEach(element => {

            gsap.from(element, {

              y: 16,
              opacity: 0.35,
              duration: 0.4,
              ease: "power2.out",

              scrollTrigger: {
                trigger: element,
                start: "top 92%",
                toggleActions: "play none none reset"
              }

            });

          });

        return;
      }


      // DESKTOP - ABOUT ME

      gsap.timeline({

        scrollTrigger: {
          trigger: "#about-me",
          start: "top 75%",
          end: "top 10%",
          scrub: 1
        }

      })

      .from("#about-me .about-line", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.6
      })

      .from("#about-me .about-portrait", {
        x: -80,
        opacity: 0,
        duration: 1
      }, 0)

      .from('#about-me [data-scroll="about-text"]', {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 0.7
      }, 0.2)

      .from("#about-me .aboutme-button", {
        y: 20,
        opacity: 0,
        stagger: 0.15,
        duration: 0.5
      }, 0.6)

      .from("#about-me .pillar", {
        y: 50,
        opacity: 0,
        stagger: 0.2,
        duration: 0.6
      }, 0.8);


      // DESKTOP - SKILLS HEADER

      gsap.from("#skills .skills-header > *", {

        scrollTrigger: {
          trigger: "#skills .skills-header",
          start: "top 85%",
          end: "top 50%",
          scrub: 1
        },

        y: 45,
        opacity: 0,
        stagger: 0.2,
        ease: "power2.out"

      });


      // DESKTOP - CATEGORY SUBTITLES

      document.querySelectorAll("#skills .grid-subtitle")
        .forEach(subtitle => {

          gsap.timeline({

            scrollTrigger: {
              trigger: subtitle,
              start: "top 90%",
              end: "top 50%",
              scrub: 1
            }

          })

          .from(subtitle.querySelector("span"), {
            x: -30,
            opacity: 0,
            duration: 0.5
          })

          .from(subtitle.querySelector(".subtitle-line"), {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 1,
            ease: "power2.out"
          }, 0.2);

        });


      // DESKTOP - SKILL CARDS

      document.querySelectorAll("#skills .skills-list")
        .forEach(list => {

          gsap.from(list.querySelectorAll(".skill-wrapper"), {

            scrollTrigger: {
              trigger: list,
              start: "top 90%",
              end: "top 75%",
              scrub: 1
            },

            y: 80,
            opacity: 0,
            scale: 0.9,
            rotationX: -15,
            transformPerspective: 1000,
            transformOrigin: "center bottom",
            stagger: 0.18,
            duration: 1,
            ease: "power3.out"

          });

        });

    }
  );

}


// ==========================================
// 04. SKILLS INTERACTIVE EFFECTS
// ==========================================

function initSkillEffects() {

  const disablePointerEffects = window.matchMedia(
    "(hover: none), (pointer: coarse), (prefers-reduced-motion: reduce)"
  );


  // Reusable pointer tracking

  function trackPointer(target, update, reset) {

    let frame = null;
    let clientX, clientY;

    target.addEventListener("mousemove", event => {

      if (disablePointerEffects.matches) return;

      clientX = event.clientX;
      clientY = event.clientY;

      if (frame !== null) return;

      frame = requestAnimationFrame(() => {

        const rect = target.getBoundingClientRect();

        update(
          clientX - rect.x,
          clientY - rect.y,
          rect
        );

        frame = null;

      });

    });

    if (!reset) return;

    target.addEventListener("mouseleave", () => {

      if (disablePointerEffects.matches) return;

      if (frame !== null) {
        cancelAnimationFrame(frame);
      }

      frame = null;

      reset();

    });

  }


  // Individual skill cards

  document.querySelectorAll(".skill-wrapper")
    .forEach(wrapper => {

      const skill = wrapper.querySelector(".skill");

      function rotate(x, y) {

        skill.style.setProperty("--rotate-x", x + "deg");
        skill.style.setProperty("--rotate-y", y + "deg");

      }

      trackPointer(

        wrapper,

        (x, y, rect) => {

          const halfWidth = rect.width / 2;
          const halfHeight = rect.height / 2;
          const maxRotation = 6;

          rotate(
            (y - halfHeight) / halfHeight * maxRotation,
            (x - halfWidth) / halfWidth * maxRotation
          );

          skill.style.setProperty("--mouse-x", x + "px");
          skill.style.setProperty("--mouse-y", y + "px");

        },

        () => rotate(0, 0)

      );

    });


  // Reactive background grid

  const skills = document.getElementById("skills");

  trackPointer(skills, (x, y) => {

    skills.style.setProperty("--grid-x", x + "px");
    skills.style.setProperty("--grid-y", y + "px");

  });

}


// ==========================================
// 05. REUSABLE PROJECT ANIMATIONS
// ==========================================

function rise(element, distance, options) {

  element.animate(
    [
      {
        opacity: 0,
        transform: "translateY(" + distance + "px)"
      },
      {
        opacity: 1,
        transform: "translateY(0)"
      }
    ],
    options
  );

}

function cancelAnimations(element) {

  element.getAnimations().forEach(animation => {
    animation.cancel();
  });

}


// ==========================================
// 06. PROJECTS DATA
// ==========================================

const projectsData = [
   // PROJECT 01 - ARCHETYPE
  {
    name: "Archetype AI",
    subtitle: "Fantasy Character Classification · Computer Vision",
    year: "2026",
    role: "Data Analyst & Python Developer",
    technologies: ["Python", "PyTorch", "CLIP", "scikit-learn", "pandas", "Streamlit"],
    type: "Personal project · Machine learning",
    background: "radial-gradient(ellipse at 50% 40%, #214339, #0b1b2d)",
    palette: ["#0b1b2d", "#214339", "#bde2c9", "#efbe77"],
    images: ["demo.png", "results.svg"].map(file => import.meta.env.BASE_URL + "archetype/" + file),
    live: "https://archetype-ai.streamlit.app/",
    github: 'https://github.com/DanielUrbinan/fantasy-character-classifier',
    caseStudy: import.meta.env.BASE_URL + "archetype/index.html",
    stories: [
      {title: "What can a portrait tell us?", description: "Inspired by my ambition to develop a video game someday, I built an interactive computer vision application that classifies fantasy characters as civilians, combatants, or creatures. Users can upload character artwork and explore how closely it matches each archetype using CLIP's image-text similarity scores. "},

      {title: "The challenge", description: "Fantasy characters often share similar visual features despite having different roles, abilities, and backgrounds. A civilian might carry a weapon, while a combatant might wear ordinary clothing. The challenge was to determine how reliably a machine learning model could distinguish these archetypes using visual information alone."},

      {title: "My solution", description: "I automated image preprocessing and feature extraction using Python and MobileNetV2, then compared multiple classifiers through repeated stratified cross-validation and hyperparameter tuning. I also evaluated two zero-shot classification approaches using CLIP. On 32 external images, V1 achieved 65.63% accuracy and a macro F1-score of 0.6611, outperforming V2 by one correct prediction"}
      ,
      {title: "What i learned", description: "Evaluating individual classification errors revealed limitations that overall accuracy alone could not explain. CLIP V1 correctly identified 7 of 13 combatants, confusing four with civilians and two with creatures. I selected V1 for the application, while recognizing that a larger independent dataset is necessary to determine whether its advantage is consistent."}
    ]
  },
    // PROJECT 02 - SALES DASHBOARD

{
    name: "Sales Performance Dashboards",
    subtitle: "Data Analytics · Business Intelligence ",
    year: "2025",
    role: "Data Analyst",
    technologies: [
      "Power BI",
      "Excel",
      "DAX",
      "Power Pivot",
      "PivotTables",
      "Data Modeling"
    ],
    type: "Personal project · Data Analytics · Simulated business case",
    background:
      "radial-gradient(ellipse at 50% 40%, #315477, #142941)",
    palette: [
      "#142941",
      "#315477",
      "#9bc8fa",
      "#75d5b2"
    ],
    images: [
    dashboardImage,
    dashboardImage2
    ],
    live: "https://github.com/DanielUrbinan/data-analytics-portfolio/tree/main/power-bi-sales-analysis",
    caseStudy: "https://github.com/DanielUrbinan/data-analytics-portfolio/tree/main/sky-park-analysis",
    github: "https://github.com/DanielUrbinan/data-analytics-portfolio",
    labels: {
        live: "View Power BI",
        caseStudy: "View Excel",
        github: "View Repository"
},
    stories: [
  {
    title: "What drives business performance?",
    description:
      "I developed two interactive dashboards using Power BI and Excel to explore sales performance, profitability and customer behavior. My goal was to help businesses understand their historical data, identify opportunities and make informed strategic decisions."
  },
  {
    title: "The challenge.",
    description:
      "Each project presented a different analytical challenge. The Power BI project required connecting multiple tables and defining meaningful business metrics, while Sky Park involved cleaning and restructuring 17,495 sales and ski lift records containing inconsistent and incomplete information."
  },
  {
    title: "My solution.",
    description:
      "I built a four-page Power BI report using relational data modeling, custom DAX measures, time intelligence and interactive tooltips. In Excel, I cleaned and transformed the original datasets, developed calculated columns and created 16 PivotTables to explore sales patterns and visitor behavior."
  },
  {
    title: "What the data revealed.",
    description:
      "At Sky Park, online purchases accounted for 49.27% of pass transactions but generated 58.60% of pass revenue, revealing a higher average transaction value. In Power BI, I identified a 24.5% year-over-year sales decline in a selected product segment, highlighting the need to investigate purchasing volume and product mix."
  }
]
    
  },
  // PROJECT 03 - VELPET

  {
    name: "Velpet",

    subtitle: "E-commerce · Web Development · UI/UX Design",

    year: "2026",

    role: "Front-End Developer & UI Designer",

    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Three.js",
      "GSAP.Animation"
    ],

    type: "Personal project · Simulated business case",

    background:
      "radial-gradient(ellipse at 50% 40%, #728b75, #304a3e)",

    palette: [
      "#304b3c",
      "#a9bda3",
      "#f6f0e5",
      "#dba66e"
    ],

    images: [
      velpetImage,
      perfomanceImage,
      velpetImage2
    ],

    live: "https://danielurbinan.github.io/Velpet/",

    github: "https://github.com/DanielUrbinan/Velpet",
    labels: {
    live: "Visit Website",
    github: "View Code"
    },
    stories: [

      {
        title: "The story behind Velpet.",

        description:
          "Velpet is a pet-care e-commerce concept designed to create a welcoming and intuitive shopping experience for pet owners. I developed the project to explore how visual identity, user experience and front-end development can work together to build a recognizable digital brand."
      },

      {
        title: "The challenge.",

        description:
          "The main challenge was balancing a distinctive brand personality with a clear and functional shopping experience. Products needed to be easy to discover while maintaining visual consistency across different sections and screen sizes."
      },

      {
        title: "My solution.",

        description:
          "I designed and developed a responsive interface using HTML, CSS and JavaScript. I combined natural colors, rounded components, interactive elements and a consistent visual hierarchy. The next development phase will focus on implementing functional product filters and search.This web was also thought out to fit in every device, so i added inclusive settings with the goal of get a good perfomance. I reduced 3D model download sizes by 36.2% while preserving their original quality. Lighthouse performance improved from 61 to 93, achieving scores of 100 in accessibility, best practices and SEO in the final audit."
      },

      {
        title: "What I learned.",

        description:
          "Velpet strengthened my understanding of responsive design, CSS layouts, component consistency and user-centered thinking. I learned how seemingly small design decisions can influence navigation, readability and the overall shopping experience"
      }

    ]
  },

  // PROJECT 04 - PERSONAL PORTFOLIO

  {
    name: "Interactive Personal Portfolio",

    subtitle: "Web Development · Creative Design",

    year: "2026",

    role: "Front-End Developer & Designer",

    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "SVG",
        "GSAP",
  "Vite"
    ],

    type: "Personal project",

    background:
      "radial-gradient(ellipse at 50% 40%, #304d6d, #0c1829)",

    palette: [
      "#080e1a",
      "#111d30",
      "#a8c4e0",
      "#ffffff"
    ],

    images: [portfolio],


    live: "",

    github: "https://github.com/DanielUrbinan/DanielUrbinam.github.io",

    stories: [

      {
        title: "A personal experience.",

        description:
          "I created this portfolio to bring together my interests in web development, data analytics and machine learning. I wanted to bring an spacial experience to show that my ambition goes farther than the space."
      },

      {
        title: "The challenge.",

        description:
          "The main challenge was combining several professional disciplines into a consistent visual identity while maintaining intuitive navigation, responsive layouts, accessibility and strong performance across different devices."
      },

      {
        title: "My solution.",

        description:
          "I built the portfolio using HTML, CSS, JavaScript, GSAP and Vite. I implemented responsive scroll animations, interactive skill cards, dynamic project filtering, image galleries and a functional contact form. I also optimized image delivery and refined the codebase, improving the desktop Lighthouse performance score from 84 to 98."
      },

      {
        title: "What I learned.",

        description:
          "This project strengthened my understanding of JavaScript architecture, DOM manipulation, asynchronous programming, responsive design and performance optimization. I learned how to balance creative ambition with usability, accessibility and maintainable code."
      }

    ]
  }

];


// ==========================================
// 07. PROJECT EXPLORER
// ==========================================

function initProjects() {

  const root = document.querySelector("#projects");

  if (!root) return;

  const hero = root.querySelector(".du-hero");
  const filters = root.querySelectorAll("[data-filter]");
  const cards = root.querySelectorAll(".du-card");
  const count = root.querySelector(".du-count");
  const dialog = root.querySelector("dialog");

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );


  // Project Explorer heading and filters

  if (!reducedMotion.matches) {

    const explorerScroll = gsap.timeline({

      scrollTrigger: {
        trigger: "#projects-explorer .du-heading",
        start: "top 85%",
        toggleActions: "play none none reset"
      }

    });

    explorerScroll

      .from("#projects-explorer .du-heading", {
        y: 25,
        opacity: 0,
        duration: 0.5,
        ease: "power2.out"
      })

      .from("#projects-explorer .du-filters", {
        y: 15,
        opacity: 0,
        duration: 0.4,
        ease: "power2.out"
      }, "-=0.2");

  }


  // Projects introduction animation

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(

      ([entry]) => {

        if (entry.isIntersecting) {
          hero.classList.add("du-enter");
        } else {
          hero.classList.remove("du-enter");
        }

      },

      {
        threshold: 0
      }

    );

    observer.observe(hero);

  }


  // Project cards scroll animation

  let projectObserver;

  if (
    !reducedMotion.matches &&
    "IntersectionObserver" in window
  ) {

    projectObserver = new IntersectionObserver(

      entries => {

        let index = 0;

        entries.forEach(entry => {

          if (!entry.isIntersecting) return;

          const card = entry.target;

          rise(card, 30, {
            duration: 600,
            delay: index * 80,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            fill: "backwards"
          });

          index++;

          projectObserver.unobserve(card);

        });

      },

      {
        threshold: 0
      }

    );

    cards.forEach(card => {
      projectObserver.observe(card);
    });

  }


  // Internal project navigation

  const projectLinks = root.querySelectorAll(
    'a[href^="#"]'
  );

  projectLinks.forEach(link => {

    link.addEventListener("click", event => {

      const target = document.getElementById(
        link.hash.slice(1)
      );

      if (!target) return;

      event.preventDefault();

      if (target === root) {
        root.setAttribute("tabindex", "-1");
      }

      target.focus({
        preventScroll: true
      });

      target.scrollIntoView({
        behavior: reducedMotion.matches
          ? "instant"
          : "smooth"
      });

    });

  });


  // Project counter

  function formatCount(number, total = cards.length) {
    return twoDigits(number) + " / " + twoDigits(total);
  }

  count.textContent = formatCount(cards.length);


  // Project filtering

  filters.forEach(button => {

    button.addEventListener("click", () => {

      projectObserver?.disconnect();

      const category = button.dataset.filter;

      let visible = 0;

      filters.forEach(item => {

        item.setAttribute(
          "aria-pressed",
          String(item === button)
        );

      });

      cards.forEach(card => {

        const categories =
          card.dataset.category.split(/\s+/);

        const showProject =
          category === "all" ||
          categories.includes(category);

        card.hidden = !showProject;

        cancelAnimations(card);

        if (card.hidden) return;

        if (!reducedMotion.matches) {

          rise(card, 20, {
            duration: 450,
            delay: visible * 80,
            easing: "ease-out",
            fill: "backwards"
          });

        }

        visible++;

      });

      count.textContent = formatCount(visible);

    });

  });


  // Initialize project modal and illustration

  initProjectDialog(
    dialog,
    cards,
    reducedMotion,
    formatCount
  );

  drawNetwork(root);

}


// ==========================================
// 08. PROJECT MODAL
// ==========================================

function initProjectDialog(
  dialog,
  cards,
  reducedMotion,
  formatCount
) {

  const slideTotal = project =>
    project.images.length || 3;

  const nextProjectIndex = () =>
    (currentProject + 1) % projectsData.length;


  // Modal elements

  const modalTitle = dialog.querySelector("#du-name");
  const modalSubtitle = dialog.querySelector("#du-subtitle");
  const modalYear = dialog.querySelector("#du-year");
  const modalCount = dialog.querySelector("#du-modal-count");
  const modalRole = dialog.querySelector("#du-role");
  const modalType = dialog.querySelector("#du-type");

  const modalTags = dialog.querySelector(".du-tags");
  const modalTabs = dialog.querySelectorAll(".du-tab");

  const storyTitle = dialog.querySelector(
    "#du-story-title"
  );

  const storyDescription = dialog.querySelector(
    "#du-story-description"
  );

  const storyContainer = dialog.querySelector(".du-copy");

  const gallery = dialog.querySelector(".du-gallery");

  const galleryVisual = dialog.querySelector(
    ".du-gallery-visual"
  );

  const slideCount = dialog.querySelector(
    ".du-slide-count"
  );

  const progressBar = dialog.querySelector(
    ".du-progress-bar"
  );

  const previousImage = dialog.querySelector(
    ".du-gallery-prev"
  );

  const nextImage = dialog.querySelector(
    ".du-gallery-next"
  );

  const nextProjectButton = dialog.querySelector(
    ".du-next-project"
  );

  const nextProjectName = dialog.querySelector(
    "#du-next-name"
  );

  const closeButton = dialog.querySelector(".du-close");
  const backButton = dialog.querySelector(".du-back");

  const liveButton = dialog.querySelector("#du-live");
  const caseStudyButton = dialog.querySelector(
  "#du-case-study"
);
  const githubButton = dialog.querySelector("#du-github");


  // Current project and image

  let currentProject = 0;
  let currentSlide = 0;


  // Reusable entrance animation

  function animateContent(element) {

    if (reducedMotion.matches) return;

    cancelAnimations(element);

    rise(element, 15, {
      duration: 450,
      easing: "ease-out"
    });

  }


  // PROJECT STORY TABS

  function showProjectTab(index) {

    const project = projectsData[currentProject];
    const story = project.stories[index];

    modalTabs.forEach((tab, tabIndex) => {

      const active = tabIndex === index;

      tab.classList.toggle("active", active);

      tab.setAttribute(
        "aria-pressed",
        String(active)
      );

    });

    storyTitle.textContent = story.title;
    storyDescription.textContent = story.description;

    animateContent(storyContainer);

  }


  // Tab click events

  modalTabs.forEach(tab => {

    tab.addEventListener("click", () => {

      const index = Number(tab.dataset.tab);

      showProjectTab(index);

    });

  });


  // TECHNOLOGY TAGS

  function renderTechnologies(
    technologies,
    container = modalTags
  ) {

    if (container === modalTags) {
      container.replaceChildren();
    }

    technologies.forEach(technology => {

      const tag = document.createElement("span");

      tag.classList.add("du-tag");

      tag.textContent = technology;

      container.appendChild(tag);

    });

  }


  // TEMPORARY GALLERY CONTENT

  function renderPlaceholder(project) {

    // First slide uses the existing cover

    if (currentSlide === 0) {

      const originalCover = cards[currentProject]
        ?.querySelector(".du-cover svg, .du-cover img");

      if (originalCover) {

        const cover = originalCover.cloneNode(true);

        galleryVisual.appendChild(cover);

        return;

      }

    }


    // Other slides display project information

    const preview = document.createElement("div");

    preview.classList.add("du-brand-preview");

    const title = document.createElement("strong");
    const subtitle = document.createElement("small");

    title.textContent = project.name + ".";

    preview.appendChild(title);


    // Technologies slide

    if (currentSlide === 1) {

      subtitle.textContent = "PROJECT TECHNOLOGIES";

      preview.appendChild(subtitle);

      const tags = document.createElement("div");

      tags.classList.add("du-tags");

      renderTechnologies(project.technologies, tags);

      preview.appendChild(tags);

    } else {

      // Visual identity slide

      subtitle.textContent = "VISUAL IDENTITY";

      preview.appendChild(subtitle);

      const palette = document.createElement("div");

      palette.classList.add("du-palette");

      project.palette.forEach(color => {

        const circle = document.createElement("span");

        circle.style.backgroundColor = color;

        palette.appendChild(circle);

      });

      preview.appendChild(palette);

    }

    galleryVisual.appendChild(preview);

  }


  // IMAGE GALLERY

  function renderGallery() {

    const project = projectsData[currentProject];

    gallery.style.background = project.background;

    galleryVisual.replaceChildren();


    // Use real screenshots when available

    if (project.images.length > 0) {

      const image = document.createElement("img");

      image.src = project.images[currentSlide];

      image.alt =
        `${project.name} - Preview ${currentSlide + 1}`;

      image.addEventListener("error", () => {

        if (!galleryVisual.contains(image)) return;

        galleryVisual.replaceChildren();

        renderPlaceholder(project);

      });

      galleryVisual.appendChild(image);

    } else {

      renderPlaceholder(project);

    }


    // Image counter

    const totalSlides = slideTotal(project);

    slideCount.textContent = formatCount(
      currentSlide + 1,
      totalSlides
    );


    // Progress bar

    const percentage =
      (currentSlide + 1) / totalSlides * 100;

    progressBar.style.width = `${percentage}%`;


    // Hide arrows when there is only one image

    previousImage.hidden = totalSlides <= 1;
    nextImage.hidden = totalSlides <= 1;


    // Animate gallery

    animateContent(galleryVisual);

  }


  // CHANGE GALLERY IMAGE

  function changeSlide(direction) {

    const project = projectsData[currentProject];

    const totalSlides = slideTotal(project);

    currentSlide =
      (currentSlide + direction + totalSlides)
      % totalSlides;

    renderGallery();

  }


  // Gallery buttons

  previousImage.addEventListener("click", () => {
    changeSlide(-1);
  });

  nextImage.addEventListener("click", () => {
    changeSlide(1);
  });


  // EXTERNAL PROJECT LINKS

  function updateProjectLink(button, url) {

    if (url) {

      button.href = url;

      button.removeAttribute("aria-disabled");
      button.removeAttribute("title");

    } else {

      button.removeAttribute("href");

      button.setAttribute("aria-disabled", "true");

      button.title = "Coming soon";

    }

  }

  //UPDATE PROJECT'S BUTTONS 
function updateButtonLabels(project) {
  const labels = project.labels ?? {};

  const defaultLive = project.name === "Archetype AI"
    ? "Try Live App"
    : "View Live Project";

  function setLabel(id, label) {
    const button = document.getElementById(id);

    const textNode = [...button.childNodes].find(
      node =>
        node.nodeType === Node.TEXT_NODE &&
        node.textContent.trim()
    );

    if (textNode) {
      textNode.textContent = label;
    }
  }

  setLabel("du-live", labels.live ?? defaultLive);

  setLabel("du-case-study", labels.caseStudy ?? "Read Case Study");

  setLabel("du-github", labels.github ?? "View Code");
}
  // LOAD PROJECT INFORMATION

  function renderProject(index) {

    if (!projectsData[index]) return;

    currentProject = index;
    currentSlide = 0;

    const project = projectsData[currentProject];


    // Titles

    modalTitle.textContent = project.name;
    modalSubtitle.textContent = project.subtitle;
    modalYear.textContent = project.year;


    // Technical information

    modalRole.textContent = project.role;
    modalType.textContent = project.type;


    // Project counter

    modalCount.textContent = formatCount(index + 1);


    // Technologies

    renderTechnologies(project.technologies);


    // External links

    // External links

    updateProjectLink(liveButton, project.live);
    updateProjectLink(caseStudyButton, project.caseStudy);
    updateProjectLink(githubButton, project.github);
    // Show case study when available

    updateButtonLabels(project);
    caseStudyButton.hidden = !project.caseStudy;
    // Customize primary button
    githubButton.removeAttribute("download");
    // Next project

    const nextIndex = nextProjectIndex();

    nextProjectName.textContent =
      projectsData[nextIndex].name;


    // Reset modal content

    showProjectTab(0);

    renderGallery();

    dialog.scrollTop = 0;

    dialog.querySelector(".du-tabs").scrollLeft = 0;

  }


  // OPEN PROJECT MODAL

  cards.forEach((card, index) => {

    const projectNumber = card.querySelector(
      ".du-number"
    );

    if (projectNumber) {
      projectNumber.textContent = formatCount(index + 1);
    }

    card.addEventListener("click", () => {

      if (!projectsData[index]) return;

      renderProject(index);

      dialog.showModal();

    });

  });


  // NEXT PROJECT

  nextProjectButton.addEventListener("click", () => {

    const nextIndex = nextProjectIndex();

    renderProject(nextIndex);

    animateContent(
      dialog.querySelector(".du-modal-main")
    );

    closeButton.focus({
      preventScroll: true
    });

  });


  // CLOSE PROJECT MODAL

  const closeProject = () => dialog.close();

  closeButton.addEventListener("click", closeProject);

  backButton.addEventListener("click", closeProject);


  // Close when clicking outside

  dialog.addEventListener("click", event => {

    const box = dialog.getBoundingClientRect();

    if (
      event.clientX < box.left ||
      event.clientX > box.right ||
      event.clientY < box.top ||
      event.clientY > box.bottom
    ) {

      dialog.close();

    }

  });


  // KEYBOARD NAVIGATION

  dialog.addEventListener("keydown", event => {

    if (event.key === "ArrowRight") {

      event.preventDefault();

      changeSlide(1);

    }

    if (event.key === "ArrowLeft") {

      event.preventDefault();

      changeSlide(-1);

    }

  });


  // MOBILE SWIPE NAVIGATION

  let touchStartX = 0;
  let touchStartY = 0;

  gallery.addEventListener(

    "touchstart",

    event => {

      touchStartX = event.changedTouches[0].clientX;
      touchStartY = event.changedTouches[0].clientY;

    },

    {
      passive: true
    }

  );

  gallery.addEventListener(

    "touchend",

    event => {

      const touchEndX = event.changedTouches[0].clientX;
      const touchEndY = event.changedTouches[0].clientY;

      const differenceX = touchStartX - touchEndX;
      const differenceY = touchStartY - touchEndY;

      if (Math.abs(differenceX) < 50) return;

      if (
        Math.abs(differenceY) > Math.abs(differenceX)
      ) return;

      if (differenceX > 0) {
        changeSlide(1);
      } else {
        changeSlide(-1);
      }

    },

    {
      passive: true
    }

  );

}


// ==========================================
// 09. NEURAL NETWORK ILLUSTRATION
// ==========================================

function drawNetwork(root) {

  const network = root.querySelector(".du-network");

  if (!network) return;


  // Create SVG elements

  function draw(tag, attributes) {

    const shape = document.createElementNS(
      "http://www.w3.org/2000/svg",
      tag
    );

    Object.entries(attributes).forEach(
      ([key, value]) => {
        shape.setAttribute(key, value);
      }
    );

    network.append(shape);

  }


  // Create neural network layers

  const layers = [3, 5, 6, 5, 3].map(

    (size, column) =>

      Array.from(

        {
          length: size
        },

        (_, row) => ({
          x: 30 + column * 60,
          y: 110 + (row - (size - 1) / 2) * 34
        })

      )

  );


  // Draw connections

  layers.slice(0, -1).forEach((layer, index) => {

    for (const point of layer) {

      for (const next of layers[index + 1]) {

        draw("line", {
          x1: point.x,
          y1: point.y,
          x2: next.x,
          y2: next.y,
          stroke: "#bacbff",
          opacity: 0.23
        });

      }

    }

  });


  // Draw neurons

  for (const point of layers.flat()) {

    draw("circle", {
      cx: point.x,
      cy: point.y,
      r: 10,
      fill: "#9ebeff",
      opacity: 0.09
    });

    draw("circle", {
      cx: point.x,
      cy: point.y,
      r: 4.5,
      fill: "#bcd2ff"
    });

  }

}


// ==========================================
// 10. CONTACT BACKGROUND
// ==========================================

function initStars() {

  const starsContainer = document.querySelector(
    ".contact-stars"
  );

  for (let i = 0; i < 85; i++) {

    const star = document.createElement("span");

    star.classList.add("contact-star");


    // Random size

    const size = Math.random() * 1.8 + 0.5;

    star.style.width = `${size}px`;
    star.style.height = `${size}px`;


    // Random position

    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 90}%`;


    // Random animation

    star.style.animationDelay =
      `-${Math.random() * 5}s`;

    star.style.animationDuration =
      `${2 + Math.random() * 5}s`;


    // Insert stars into HTML

    starsContainer.appendChild(star);

  }

}


// ==========================================
// 11. COPY EMAIL FUNCTIONALITY
// ==========================================

function initCopyButton() {

  const copyButton = document.querySelector(
    ".contact-email"
  );

  const emailAddress = document.querySelector(
    "#contact-email-address"
  );

  const copyMessage = document.querySelector(
    ".copy-message"
  );

  let copyTimeout;

  copyButton.addEventListener("click", async () => {

    clearTimeout(copyTimeout);

    try {

      await navigator.clipboard.writeText(
        emailAddress.textContent.trim()
      );

      copyMessage.textContent = "Email copied!";

    } catch (error) {

      copyMessage.textContent =
        "Please copy the email manually.";

    }

    copyTimeout = setTimeout(() => {

      copyMessage.textContent = "";

    }, 2500);

  });

}


// ==========================================
// 12. CONTACT FORM
// ==========================================

function initContactForm() {

  const contactForm = document.querySelector(
    "#contact-form"
  );

  const sendButton = document.querySelector(
    ".contact-send"
  );

  const feedback = document.querySelector(
    ".contact-feedback"
  );

  const originalButton = sendButton.innerHTML;

  let isSending = false;


  // Form submission

  contactForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (isSending) return;

    const formData = new FormData(contactForm);


    // Validate fields

    for (const field of [
      "name",
      "email",
      "subject",
      "message"
    ]) {

      const value = formData.get(field).trim();

      const input = contactForm.elements.namedItem(field);

      if (!value || value.length < input.minLength) {

        feedback.textContent =
          "Please complete all fields correctly.";

        feedback.dataset.status = "error";

        input.focus();

        return;

      }

      formData.set(field, value);

    }


    // Loading state

    isSending = true;

    sendButton.disabled = true;

    sendButton.textContent = "Sending...";

    feedback.textContent = "";

    feedback.dataset.status = "loading";


    try {

      const response = await fetch(

        contactForm.action.replace(
          "formsubmit.co/",
          "formsubmit.co/ajax/"
        ),

        {
          method: "POST",
          body: formData,
          headers: {
            Accept: "application/json"
          }
        }

      );

      const result = await response.json();

      if (
        !response.ok ||
        String(result.success) !== "true"
      ) {

        throw new Error("Submission failed");

      }


      // Success state

      feedback.textContent =
        "Message sent successfully. Thank you for reaching out!";

      feedback.dataset.status = "success";

      contactForm.reset();

    } catch (error) {


      // Error state

      feedback.textContent =
        "Something went wrong. Please try again or email me directly.";

      feedback.dataset.status = "error";

      console.error(error);

    } finally {


      // Restore button

      isSending = false;

      sendButton.disabled = false;

      sendButton.innerHTML = originalButton;

    }

  });

}


// ==========================================
// 13. INITIALIZE PORTFOLIO
// ==========================================

initNavigation();

initIntroduction();

initReveals();

initSkillEffects();

if (document.readyState === "loading") {

  document.addEventListener(
    "DOMContentLoaded",
    initProjects
  );

} else {

  initProjects();

}

initStars();

initCopyButton();

initContactForm();