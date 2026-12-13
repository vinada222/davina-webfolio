function renderProjectGrid(containerId, projects){
      const grid = document.getElementById(containerId);
      if (!grid) return;

      projects.forEach(p => {
        const card = p.detail ? document.createElement('a') : document.createElement('div');
        card.className = 'proj-card';
        card.innerHTML = `
          <div class="proj-thumb-frame">
            <span class="corner corner-tl"></span>
            <span class="corner corner-tr"></span>
            <span class="corner corner-bl"></span>
            <span class="corner corner-br"></span>
            <img class="proj-thumb reveal" src="${p.img}" alt="${p.title}">
          </div>
          <h4>${p.title.toUpperCase()}</h4>
          <p>${p.desc}</p>
        `;
        if (p.detail){
            card.href = `./gallery.html?project=${encodeURIComponent(p.detail.id)}`;
            card.setAttribute('aria-label', `View ${p.title} project gallery`);
          } else if (p.url){
            card.addEventListener('click', () => window.open(p.url, '_blank', 'noopener'));
        }
        grid.appendChild(card);
      });
    }

    function setupEmailLinks(){
      const emailLinks = document.querySelectorAll('.social-icon[aria-label="Email"]');
      const userAgent = navigator.userAgent;
      const isAndroid = /Android/i.test(userAgent);
      const isAppleMobile = /iPhone|iPad|iPod/i.test(userAgent)
        || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      const isMobile = isAndroid || isAppleMobile;

      if (!isMobile) return;

      emailLinks.forEach(link => {
        const recipient = new URL(link.href).searchParams.get('to');
        if (!recipient){
          console.error('Email contact link is missing its recipient address.', link.href);
          return;
        }

        link.removeAttribute('target');
        if (isAndroid){
          link.href = `intent://compose?to=${encodeURIComponent(recipient)}#Intent;scheme=mailto;package=com.google.android.gm;S.browser_fallback_url=${encodeURIComponent(link.href)};end`;
        } else if (isAppleMobile){
          const webComposeUrl = link.href;
          link.href = `googlegmail://co?to=${encodeURIComponent(recipient)}`;
          link.addEventListener('click', () => {
            let fallbackTimer;
            const cleanUpFallback = () => {
              window.clearTimeout(fallbackTimer);
              document.removeEventListener('visibilitychange', handlePageHidden);
              window.removeEventListener('pagehide', handlePageHidden);
            };
            const handlePageHidden = () => {
              if (document.hidden) cleanUpFallback();
            };

            fallbackTimer = window.setTimeout(() => {
              cleanUpFallback();
              if (!document.hidden) window.location.assign(webComposeUrl);
            }, 1200);
            document.addEventListener('visibilitychange', handlePageHidden);
            window.addEventListener('pagehide', handlePageHidden);
          });
        } else {
          link.href = `mailto:${recipient}`;
        }
      });
    }

    setupEmailLinks();

    //School Organization Works
    renderProjectGrid('projectGrid', [
      {
        title: "Computer Students' Society (CSS)",
        desc: "School Organization multimedia works, creating publication materials, promotional content, merchandise, and visual assets. ",
        img: "./photos/CSSBooth25.png",
        detail: {
          id: "css"
        }
      },
      {
        title: "Creative Compositing & Manipulation",
        desc: "Specializing in creative digital compositing, blending advanced photo manipulation techniques with stylized user-interface overlays to create high-impact, narrative-driven visual assets.",
        img: "./photos/MCC COLLAGE.png",
        detail: {
          id: "creative-compositing"
        }
      },
    ]);

    // IMAGE SLOTS: GD Internship Works
    renderProjectGrid('projectGrid2', [
      {
        title: "Neosense Integrated Solutions",
        desc: "Design graphics focusing on advertisements for social media that the company specializes in cutting-edge security systems and advanced timekeeping solutions.",
        img: "./photos/Scene%201.png",
        detail: {
          id: "neosense"
        }
      },
      {
        title: "J.KOpi",
        desc: "Design for social media posts, carousels, and stories for a social media marketing agency, creating strong brand identity and advertising.",
        img: "./photos/JKopi%20Thumbnail.png",
        detail: {
          id: "jkopi"
        }
      },
      {
        title: "Beauty Pout",
        desc: "Advertising graphics on launching their lip cosmetic products and creating special promos, tutorials, and photoshoots.",
        img: "./photos/BeautyPout.png",
        detail: {
          id: "beauty-pout"
        }
      }
    ]);

    // IMAGE SLOTS: 3 best logos
    renderProjectGrid('projectGrid3', [
      {
        title: "Gailcast",
        desc: "Beauty & Wellness E-Commerce Website",
        img: "./photos/Gailcast.png",
        detail: {
          id: "gailcast-logofolio"
        }
      },
      {
        title: "Computer Students' Society",
        desc: "Redesigned logo and brand identity (2025).",
        img: "./photos/CSSLOGOORG.jpg",
        detail: {
          id: "css-logofolio"
        }
      }
    ]);

    const projectFilterButtons = document.querySelectorAll('.project-filters [data-project-filter]');
    const projectCategories = document.querySelectorAll('[data-project-category]');

    projectFilterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const filter = button.dataset.projectFilter;

        projectFilterButtons.forEach(filterButton => {
          const isActive = filterButton === button;
          filterButton.classList.toggle('is-active', isActive);
          filterButton.setAttribute('aria-pressed', String(isActive));
        });

        projectCategories.forEach(category => {
          category.hidden = filter !== 'all' && category.dataset.projectCategory !== filter;
        });
      });
    });

    const websiteProjectFilterButtons = document.querySelectorAll('.website-project-filters [data-website-project-filter]');
    const websiteProjects = document.querySelectorAll('[data-website-project-categories]');
    const websiteProjectPanels = document.querySelectorAll('[data-website-project-panel]');
    const websiteProjectEmptyStates = document.querySelectorAll('[data-website-project-empty]');

    websiteProjectFilterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const filter = button.dataset.websiteProjectFilter;

        websiteProjectFilterButtons.forEach(filterButton => {
          const isActive = filterButton === button;
          filterButton.classList.toggle('is-active', isActive);
          filterButton.setAttribute('aria-pressed', String(isActive));
        });

        let hasVisibleProjects = false;
        websiteProjects.forEach(project => {
          const categories = project.dataset.websiteProjectCategories.split(/\s+/);
          project.hidden = filter !== 'all' && !categories.includes(filter);
          if (!project.hidden) hasVisibleProjects = true;
        });

        websiteProjectPanels.forEach(panel => {
          panel.hidden = !panel.querySelector('[data-website-project-categories]:not([hidden])');
        });

        websiteProjectEmptyStates.forEach(emptyState => {
          emptyState.hidden = filter === 'all'
            || hasVisibleProjects
            || emptyState.dataset.websiteProjectEmpty !== filter;
        });
      });
    });
   
    const navLinks = document.querySelectorAll('nav a[data-target]');
    const sectionLinks = document.querySelectorAll('a[data-target]');
    const menuButton = document.querySelector('.menu-toggle');
    const primaryNavigation = document.getElementById('primaryNavigation');
    const siteHeader = menuButton?.closest('.site-header');
    if (menuButton && primaryNavigation && siteHeader){
      document.body.classList.add('mobile-menu-enabled');

      const setMenuOpen = isOpen => {
        primaryNavigation.classList.toggle('is-open', isOpen);
        menuButton.setAttribute('aria-expanded', String(isOpen));
        menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
      };

      menuButton.addEventListener('click', () => {
        setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
      });
      primaryNavigation.addEventListener('click', event => {
        if (event.target instanceof Element && event.target.closest('a')){
          setMenuOpen(false);
        }
      });
      document.addEventListener('click', event => {
        if (menuButton.getAttribute('aria-expanded') === 'true' && !siteHeader.contains(event.target)){
          setMenuOpen(false);
        }
      });
      document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true'){
          setMenuOpen(false);
          menuButton.focus();
        }
      });
      window.addEventListener('resize', () => {
        if (window.innerWidth > 700) setMenuOpen(false);
      });
    }
    const navSections = ['home', 'projects', 'certifications', 'skills', 'contact']
      .map(id => document.getElementById(id))
      .filter(Boolean);
    const root = document.documentElement;
    const originalScrollBehavior = root.style.scrollBehavior;
    let scrollAnimationFrame = null;

    function setActiveNav(id){
      navLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.target === id);
      });
    }

    function focusSection(target){
      if (!target.hasAttribute('tabindex')){
        target.setAttribute('tabindex', '-1');
      }
      target.focus({ preventScroll: true });
    }

    function scrollToSection(target, onComplete){
      if (scrollAnimationFrame !== null){
        cancelAnimationFrame(scrollAnimationFrame);
        scrollAnimationFrame = null;
      }

      const destination = destinationFor(target);
      root.style.scrollBehavior = 'auto';
      const start = window.scrollY;
      const distance = destination - start;

      if (Math.abs(distance) < 1){
        root.style.scrollBehavior = originalScrollBehavior;
        onComplete();
        return;
      }

      const duration = Math.min(1100, Math.max(500, Math.abs(distance) * 0.35));
      const startedAt = performance.now();

      function animateScroll(now){
        const progress = Math.min((now - startedAt) / duration, 1);
        const easedProgress = progress < 0.5
          ? 4 * progress * progress * progress
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

        window.scrollTo(0, start + distance * easedProgress);

        if (progress < 1){
          scrollAnimationFrame = requestAnimationFrame(animateScroll);
        } else {
          scrollAnimationFrame = null;
          root.style.scrollBehavior = originalScrollBehavior;
          onComplete();
        }
      }

      scrollAnimationFrame = requestAnimationFrame(animateScroll);
    }

    function destinationFor(target){
      const marginTop = parseFloat(window.getComputedStyle(target).scrollMarginTop) || 0;
      const maxScroll = Math.max(0, root.scrollHeight - window.innerHeight);
      return Math.max(0, Math.min(
        maxScroll,
        target.getBoundingClientRect().top + window.scrollY - marginTop
      ));
    }

    sectionLinks.forEach(link => {
      link.addEventListener('click', event => {
        if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

        const target = document.getElementById(link.dataset.target);
        if (!target) return;

        event.preventDefault();
        setActiveNav(link.dataset.target);
        scrollToSection(target, () => {
          focusSection(target);
          if (window.location.hash !== link.hash){
            window.history.pushState(null, '', link.hash);
          }
        });
      });
    });

    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          setActiveNav(entry.target.id);
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

    navSections.forEach(section => sectionObserver.observe(section));

    // Page loader: show for a minimum time so it's actually visible,
    // then fade out once the page (images, etc.) has finished loading
    (function initPageLoader(){
      const loaderEl = document.getElementById('pageLoader');
      if (!loaderEl) return;

      const navigation = performance.getEntriesByType('navigation')[0];
      if ((navigation && navigation.type === 'back_forward')
        || document.documentElement.classList.contains('skip-main-loader')){
        loaderEl.remove();
        document.documentElement.classList.remove('skip-main-loader');
        return;
      }

      const progressLabelEl = document.getElementById('loaderPercent');
      const statusEl = document.getElementById('loaderStatus');
      const progressBarEl = document.getElementById('loaderProgress');
      const progressFillEl = loaderEl.querySelector('.loader-progress-fill');
      const lastTitleLetterEl = loaderEl.querySelector('.loader-letter:last-child');
      let progressFrame = null;
      let progressComplete = false;
      let titleAnimationComplete = !lastTitleLetterEl
        || window.getComputedStyle(lastTitleLetterEl).opacity === '1';

      function cssTimeToMilliseconds(value){
        const time = parseFloat(value) || 0;
        return value.trim().endsWith('ms') ? time : time * 1000;
      }

      function hideLoaderWhenReady(){
        if (!progressComplete || !titleAnimationComplete) return;

        window.setTimeout(() => {
          loaderEl.classList.add('is-hidden');
          window.setTimeout(() => loaderEl.remove(), 550);
        }, 350);
      }

      if (lastTitleLetterEl && !titleAnimationComplete){
        lastTitleLetterEl.addEventListener('animationend', event => {
          if (event.animationName !== 'loader-title-rise') return;
          titleAnimationComplete = true;
          hideLoaderWhenReady();
        }, { once: true });
      }

      function setProgress(value){
        const displayedProgress = Math.round(value);
        if (progressLabelEl) progressLabelEl.textContent = `${displayedProgress}%`;
        if (progressBarEl) progressBarEl.setAttribute('aria-valuenow', String(displayedProgress));
      }

      function startLoader(){
        if (progressFrame !== null) window.cancelAnimationFrame(progressFrame);
        setProgress(0);
        const startProgress = 0;
        const lastLetterAnimation = lastTitleLetterEl
          ? window.getComputedStyle(lastTitleLetterEl)
          : null;
        const completionDuration = lastLetterAnimation
          ? cssTimeToMilliseconds(lastLetterAnimation.animationDelay)
            + cssTimeToMilliseconds(lastLetterAnimation.animationDuration)
          : 3000;
        if (progressFillEl) progressFillEl.style.transitionDuration = `${completionDuration}ms`;
        loaderEl.classList.add('is-progressing');
        const completionStartedAt = performance.now();

        function completeProgress(now){
          const progress = completionDuration === 0
            ? 1
            : Math.max(0, Math.min((now - completionStartedAt) / completionDuration, 1));
          setProgress(startProgress + (100 - startProgress) * progress);

          if (progress < 1){
            progressFrame = window.requestAnimationFrame(completeProgress);
            return;
          }

          if (statusEl) statusEl.textContent = 'READY';
          loaderEl.classList.add('is-loaded');
          progressComplete = true;
          hideLoaderWhenReady();
        }

        if (completionDuration === 0){
          completeProgress(completionStartedAt);
        } else {
          progressFrame = window.requestAnimationFrame(completeProgress);
        }
      }

      if (document.readyState === 'complete') {
        startLoader();
      } else {
        window.addEventListener('load', startLoader);
      }
    })();

    window.addEventListener('pageshow', event => {
      if (!event.persisted) return;
      try {
        sessionStorage.removeItem('skip-main-loader');
      } catch (error) {
        console.error('Could not clear the page-loader navigation state.', error);
      }
    });

    // Dark / light mode toggle
    // First .toggle-btn = moon icon (dark mode), second = sun icon (light mode)
    const modeToggles = document.querySelectorAll('.nav-toggles .toggle-btn');
    const darkToggle = modeToggles[0];
    const lightToggle = modeToggles[1];

    function applyTheme(mode){
      document.body.classList.toggle('light-mode', mode === 'light');
      if (darkToggle) darkToggle.classList.toggle('active', mode === 'dark');
      if (lightToggle) lightToggle.classList.toggle('active', mode === 'light');
      if (darkToggle) darkToggle.setAttribute('aria-pressed', String(mode === 'dark'));
      if (lightToggle) lightToggle.setAttribute('aria-pressed', String(mode === 'light'));
      try { localStorage.setItem('portfolio-theme', mode); } catch (e) {}
    }

    if (darkToggle) darkToggle.addEventListener('click', () => applyTheme('dark'));
    if (lightToggle) lightToggle.addEventListener('click', () => applyTheme('light'));

    let savedTheme = 'dark';
    try { savedTheme = localStorage.getItem('portfolio-theme') || 'dark'; } catch (e) {}
    applyTheme(savedTheme);

    // Reveal each item as it enters the viewport so long sections animate while scrolling.
    (function initScrollReveal(){
      const items = document.querySelectorAll('.reveal');
      if (!('IntersectionObserver' in window)){
        items.forEach(item => item.classList.add('in-view'));
        return;
      }

      const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

      items.forEach(item => revealObserver.observe(item));
    })();

    const EDGE_SENSITIVITY = 0;
const COLOR_SENSITIVITY = EDGE_SENSITIVITY + 5;
const GLOW_INTENSITY = 1.6;

function getEdgeProximity(rect, x, y) {
  const cx = rect.width / 2;
  const cy = rect.height / 2;
  const dx = x - cx;
  const dy = y - cy;
  let kx = Infinity;
  let ky = Infinity;
  if (dx !== 0) kx = cx / Math.abs(dx);
  if (dy !== 0) ky = cy / Math.abs(dy);
  return Math.min(Math.max(1 / Math.min(kx, ky), 0), 1);
}

function getCursorAngle(rect, x, y) {
  const cx = rect.width / 2;
  const cy = rect.height / 2;
  const dx = x - cx;
  const dy = y - cy;
  if (dx === 0 && dy === 0) return 0;
  let degrees = Math.atan2(dy, dx) * (180 / Math.PI) + 90;
  if (degrees < 0) degrees += 360;
  return degrees;
}

document.querySelectorAll('.skill-card').forEach(item => {
  item.addEventListener('pointermove', (e) => {
    const rect = item.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const proximity = getEdgeProximity(rect, x, y) * 100;
    const angle = getCursorAngle(rect, x, y);

    const borderOpacity = Math.max(0, (proximity - COLOR_SENSITIVITY) / (100 - COLOR_SENSITIVITY));
    const glowOpacity = Math.min(1, Math.max(0, (proximity - EDGE_SENSITIVITY) / (100 - EDGE_SENSITIVITY)) * GLOW_INTENSITY);

    item.style.setProperty('--angle', `${angle}deg`);
    item.style.setProperty('--border-opacity', borderOpacity);
    item.style.setProperty('--glow-opacity', glowOpacity);
  });

  item.addEventListener('pointerleave', () => {
    item.style.setProperty('--border-opacity', 0);
    item.style.setProperty('--glow-opacity', 0);
  });
});

document.querySelectorAll('.tool-grid').forEach(grid => {
  const cards = grid.querySelectorAll('.tool-card');
  let pointerX = 0;
  let pointerY = 0;
  let animationFrame = null;

  // Update every card so nearby borders can catch the same pointer spotlight.
  grid.addEventListener('mousemove', event => {
    pointerX = event.clientX;
    pointerY = event.clientY;
    if (animationFrame !== null) return;

    animationFrame = requestAnimationFrame(() => {
      cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const x = pointerX - rect.left;
        const y = pointerY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
      animationFrame = null;
    });
  });

  grid.addEventListener('mouseleave', () => {
    if (animationFrame !== null){
      cancelAnimationFrame(animationFrame);
      animationFrame = null;
    }
    cards.forEach(card => {
      card.style.removeProperty('--mouse-x');
      card.style.removeProperty('--mouse-y');
    });
  });
});

// Make static project cards open their link when clicked (except when clicking an inner link)
document.querySelectorAll('.proj-card-static').forEach(el => {
  const url = el.dataset.projectUrl;
  if (!url) return;
  el.addEventListener('click', (e) => {
    if (e.target.closest('a')) return; // let actual links behave normally
    window.open(url, '_blank', 'noopener');
  });
});

// Back to top button (in the footer)
const backToTopBtn = document.getElementById('backToTop');
if (backToTopBtn){
  backToTopBtn.addEventListener('click', () => {
    const homeSection = document.getElementById('home');
    if (!homeSection) return;

    setActiveNav('home');
    scrollToSection(homeSection, () => {
      focusSection(homeSection);
      if (window.location.hash !== '#home'){
        window.history.pushState(null, '', '#home');
      }
    });
  });
}

const certificationPreviewTrigger = document.getElementById('certificationPreviewTrigger');
const certificationPreview = document.getElementById('certificationPreview');
const closeCertificationPreview = document.getElementById('closeCertificationPreview');

if (certificationPreviewTrigger && certificationPreview && closeCertificationPreview){
  certificationPreviewTrigger.addEventListener('click', () => certificationPreview.showModal());
  closeCertificationPreview.addEventListener('click', () => certificationPreview.close());
  certificationPreview.addEventListener('click', event => {
    if (event.target === certificationPreview) certificationPreview.close();
  });
  certificationPreview.addEventListener('keydown', event => {
    if (event.key === 'Escape'){
      event.preventDefault();
      certificationPreview.close();
    }
  });
}