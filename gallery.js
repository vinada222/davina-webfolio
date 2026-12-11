const galleryProjects = {
  css: {
    title: "Computer Students' Society (CSS)",
    desc: "School Organization multimedia works, creating publication materials, promotional content, merchandise, and visual assets.",
    category: "Multimedia & Graphic Works",
    panelEyebrow: "SCHOOL ORGANIZATION WORKS",
    panelHeading: "School Publication Materials, Mockups, & Posters"
  },
  'creative-compositing': {
    title: "Creative Compositing & Manipulation",
    projectLabel: "Computer Students' Society (CSS)",
    desc: "Specializing in creative digital compositing, blending advanced photo manipulation techniques with stylized user-interface overlays to create high-impact, narrative-driven visual assets.",
    category: "Multimedia & Graphic Works",
    panelEyebrow: "CREATIVE COMPOSITING & MANIPULATION",
    panelHeading: "Creative Compositing & Manipulation"
  },
  neosense: {
    title: "Neosense Integrated Solutions",
    desc: "Design graphics focusing on advertisements for social media that the company specializes in cutting-edge security systems and advanced timekeeping solutions.",
    category: "Social Media Post, Carousels, & Stories",
    panelEyebrow: "GD INTERNSHIP WORKS",
    panelHeading: "Social Media Post, Carousels, & Stories"
  },
  jkopi: {
    title: "J.KOpi",
    desc: "Design for social media posts, carousels, and stories for a social media marketing agency, creating strong brand identity and advertising.",
    category: "Social Media Post, Carousels, & Stories",
    panelEyebrow: "GD INTERNSHIP WORKS",
    panelHeading: "Social Media Post, Carousels, & Stories"
  },
  'beauty-pout': {
    title: "Beauty Pout",
    desc: "Advertising graphics on launching their lip cosmetic products and creating special promos, tutorials, and photoshoots.",
    category: "Social Media Carousels",
    panelEyebrow: "GD INTERNSHIP WORKS",
    panelHeading: "Social Media Post, Carousels, & Stories"
  }
};

const selectedProjectId = new URLSearchParams(window.location.search).get('project');
const projectId = Object.hasOwn(galleryProjects, selectedProjectId) ? selectedProjectId : 'css';
const project = galleryProjects[projectId];
const darkThemeToggle = document.getElementById('darkThemeToggle');
const lightThemeToggle = document.getElementById('lightThemeToggle');
const menuButton = document.querySelector('.menu-toggle');
const galleryNavigation = document.getElementById('galleryNavigation');
const siteHeader = menuButton?.closest('.site-header');

if (menuButton && galleryNavigation && siteHeader){
  document.body.classList.add('mobile-menu-enabled');

  const setMenuOpen = isOpen => {
    galleryNavigation.classList.toggle('is-open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
  };

  menuButton.addEventListener('click', () => {
    setMenuOpen(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  galleryNavigation.addEventListener('click', event => {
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
    if (window.innerWidth > 700){
      setMenuOpen(false);
    }
  });
}

document.querySelectorAll('a[href^="index.html"]').forEach(link => {
  link.addEventListener('click', () => {
    try {
      sessionStorage.setItem('skip-main-loader', 'true');
    } catch (error) {
      console.error('Could not preserve the page-loader state when leaving the gallery.', error);
    }
  });
});

function applyTheme(mode){
  const isLight = mode === 'light';
  document.body.classList.toggle('light-mode', isLight);
  darkThemeToggle.classList.toggle('active', !isLight);
  lightThemeToggle.classList.toggle('active', isLight);
  darkThemeToggle.setAttribute('aria-pressed', String(!isLight));
  lightThemeToggle.setAttribute('aria-pressed', String(isLight));
  try {
    localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
  } catch (error) {
    console.error('Could not save the selected color theme.', error);
  }
}

darkThemeToggle.addEventListener('click', () => applyTheme('dark'));
lightThemeToggle.addEventListener('click', () => applyTheme('light'));

let savedTheme = 'dark';
try {
  savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
} catch (error) {
  console.error('Could not read the saved color theme.', error);
}
applyTheme(savedTheme);

document.title = `${project.title} | Davina's Art`;
document.getElementById('galleryEyebrow').textContent = project.panelEyebrow;
document.getElementById('galleryHeading').textContent = project.panelHeading || project.title;
document.getElementById('galleryDesc').textContent = project.desc || '';
document.getElementById('galleryProjectTitle').textContent = (project.projectLabel || project.title).toUpperCase();

const category = document.getElementById('galleryCategory');
if (project.category){
  category.textContent = project.category;
} else {
  category.hidden = true;
}

const galleryGrid = document.getElementById('galleryGrid');
if (projectId === 'neosense'){
  galleryGrid.classList.add('gallery-grid-neosense');
}
if (projectId === 'beauty-pout'){
  galleryGrid.classList.add('gallery-grid-beauty-pout');
}
const schoolOrganizationArtworks = [
  {
    layout: 'folder',
    photos: [
      { src: './photos/VisitBooth1.png', thumbnailSrc: './photos/gallery-thumbnails/VisitBooth1.webp', displaySrc: './photos/gallery-display/VisitBooth1.webp', alt: 'Visit Our Booth poster for the Computer Students’ Society' },
      { src: './photos/VisitBooth2.png', thumbnailSrc: './photos/gallery-thumbnails/VisitBooth2.webp', displaySrc: './photos/gallery-display/VisitBooth2.webp', alt: 'Activities poster for the Computer Students’ Society booth' }
    ]
  },
  {
    layout: 'folder',
    photos: [
      { src: './photos/AKWE1.png', thumbnailSrc: './photos/gallery-thumbnails/AKWE1.webp', displaySrc: './photos/gallery-display/AKWE1.webp', alt: 'Acquaintance Party dress code poster' },
      { src: './photos/AKWE2.png', thumbnailSrc: './photos/gallery-thumbnails/AKWE2.webp', displaySrc: './photos/gallery-display/AKWE2.webp', alt: 'Acquaintance Party dress code guidelines poster' }
    ]
  },
  {
    layout: 'single',
    photos: [
      { src: './photos/AKWE3.png', thumbnailSrc: './photos/gallery-thumbnails/AKWE3.webp', displaySrc: './photos/gallery-display/AKWE3.webp', alt: 'Acquaintance Party poster' }
    ]
  },
  {
    layout: 'folder-portrait',
    photos: [
      { src: './photos/REGIS1.png', thumbnailSrc: './photos/gallery-thumbnails/REGIS1.webp', displaySrc: './photos/gallery-display/REGIS1.webp', alt: 'Registration poster', width: 3373, height: 4770 },
      { src: './photos/REGIS2.png', thumbnailSrc: './photos/gallery-thumbnails/REGIS2.webp', displaySrc: './photos/gallery-display/REGIS2.webp', alt: 'Registration details poster', width: 4961, height: 7016 }
    ]
  },
  {
    layout: 'single-wide',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/AKWE HEADER.png', thumbnailSrc: './photos/gallery-thumbnails/AKWE-HEADER.webp', displaySrc: './photos/gallery-display/AKWE-HEADER.webp', alt: 'Acquaintance Party header', width: 5040, height: 2835 }
    ]
  },
  {
    layout: 'single-wide-right',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/CSSUni.png', thumbnailSrc: './photos/gallery-thumbnails/CSSUni.webp', displaySrc: './photos/gallery-display/CSSUni.webp', alt: 'Computer Students’ Society university artwork', width: 18192, height: 12128 }
    ]
  },
  {
    layout: 'single-wide-right-after',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/gallery-display/Collar.png', thumbnailSrc: './photos/gallery-thumbnails/Collar.webp', displaySrc: './photos/gallery-display/Collar.webp', alt: 'Computer Students’ Society collar design mockup', width: 1602, height: 1080 }
    ]
  },
  {
    layout: 'single-wide-right-next',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/gallery-thumbnails/PinMerch.png', thumbnailSrc: './photos/gallery-thumbnails/PinMerch.webp', displaySrc: './photos/gallery-display/PinMerch.webp', alt: 'Computer Students’ Society pin merchandise mockup', width: 1602, height: 1080 }
    ]
  },
  {
    layout: 'single-portrait',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/CLOSING REGISTRATION.png', thumbnailSrc: './photos/gallery-thumbnails/CLOSING-REGISTRATION.webp', displaySrc: './photos/gallery-display/CLOSING-REGISTRATION.webp', alt: 'Closing registration poster', width: 4961, height: 7016 }
    ]
  },
  {
    layout: 'single-portrait-after',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/gallery-display/CtrlAltExcel Teaser.png', thumbnailSrc: './photos/gallery-thumbnails/CtrlAltExcel-Teaser.webp', displaySrc: './photos/gallery-display/CtrlAltExcel-Teaser.webp', alt: 'CtrlAltExcel teaser graphic', width: 1080, height: 1350 }
    ]
  }
];

const creativeCompositingArtworks = [
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/MCC COLLAGE.png', thumbnailSrc: './photos/gallery-thumbnails/MCC-COLLAGE.webp', displaySrc: './photos/gallery-display/MCC-COLLAGE.webp', alt: 'MCC collage, a creative compositing and manipulation artwork', width: 1081, height: 1351 }
    ]
  },
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/Kenji.png', thumbnailSrc: './photos/gallery-thumbnails/Kenji.webp', displaySrc: './photos/gallery-display/Kenji.webp', alt: 'Kenji creative compositing and manipulation artwork', width: 1081, height: 1351 }
    ]
  },
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/Chloe.png', thumbnailSrc: './photos/gallery-thumbnails/Chloe.webp', displaySrc: './photos/gallery-display/Chloe.webp', alt: 'Chloe creative compositing and manipulation artwork', width: 1081, height: 1351 }
    ]
  },
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/Churchill.png', thumbnailSrc: './photos/gallery-thumbnails/Churchill.webp', displaySrc: './photos/gallery-display/Churchill.webp', alt: 'Churchill creative compositing and manipulation artwork', width: 1081, height: 1351 }
    ]
  },
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/Eyan.png', thumbnailSrc: './photos/gallery-thumbnails/Eyan.webp', displaySrc: './photos/gallery-display/Eyan.webp', alt: 'Eyan creative compositing and manipulation artwork', width: 3375, height: 4219 }
    ]
  }
];

const neosenseArtworks = [
  {
    layout: 'folder-square',
    photos: [
      { src: './photos/NP_Scene 1.png', thumbnailSrc: './photos/gallery-thumbnails/NP_Scene-1.webp', displaySrc: './photos/gallery-display/NP_Scene-1.webp', alt: 'Neosense Integrated Solutions social media carousel, slide 1', width: 376, height: 376 },
      { src: './photos/NP_Scene 2.png', thumbnailSrc: './photos/gallery-thumbnails/NP_Scene-2.webp', displaySrc: './photos/gallery-display/NP_Scene-2.webp', alt: 'Neosense Integrated Solutions social media carousel, slide 2', width: 376, height: 376 },
      { src: './photos/NP_Scene 3.png', thumbnailSrc: './photos/gallery-thumbnails/NP_Scene-3.webp', displaySrc: './photos/gallery-display/NP_Scene-3.webp', alt: 'Neosense Integrated Solutions social media carousel, slide 3', width: 376, height: 376 },
      { src: './photos/NP_Scene 4.png', thumbnailSrc: './photos/gallery-thumbnails/NP_Scene-4.webp', displaySrc: './photos/gallery-display/NP_Scene-4.webp', alt: 'Neosense Integrated Solutions social media carousel, slide 4', width: 376, height: 376 }
    ]
  },
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/Neosense_Scene 1.1.png', thumbnailSrc: './photos/gallery-thumbnails/Neosense_Scene-1.1.webp', displaySrc: './photos/gallery-display/Neosense_Scene-1.1.webp', alt: 'Neosense Integrated Solutions, Scene 1.1 artwork', width: 429, height: 435 }
    ]
  },
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/NS_Post1.png', thumbnailSrc: './photos/gallery-thumbnails/NS_Post1.webp', displaySrc: './photos/gallery-display/NS_Post1.webp', alt: 'Neosense Integrated Solutions social media post 1', width: 437, height: 437 }
    ]
  },
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/NS_Post2.png', thumbnailSrc: './photos/gallery-thumbnails/NS_Post2.webp', displaySrc: './photos/gallery-display/NS_Post2.webp', alt: 'Neosense Integrated Solutions social media post 2', width: 435, height: 435 }
    ]
  },
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/NS_Post3.png', thumbnailSrc: './photos/gallery-thumbnails/NS_Post3.webp', displaySrc: './photos/gallery-display/NS_Post3.webp', alt: 'Neosense Integrated Solutions social media post 3', width: 435, height: 435 }
    ]
  },
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/NS_Post4.png', thumbnailSrc: './photos/gallery-thumbnails/NS_Post4.webp', displaySrc: './photos/gallery-display/NS_Post4.webp', alt: 'Neosense Integrated Solutions social media post 4', width: 435, height: 435 }
    ]
  },
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/Holiday1.png', thumbnailSrc: './photos/gallery-thumbnails/Holiday1.webp', displaySrc: './photos/gallery-display/Holiday1.webp', alt: 'Neosense Integrated Solutions holiday social media post 1', width: 570, height: 570 }
    ]
  },
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/Holiday2.png', thumbnailSrc: './photos/gallery-thumbnails/Holiday2.webp', displaySrc: './photos/gallery-display/Holiday2.webp', alt: 'Neosense Integrated Solutions holiday social media post 2', width: 570, height: 570 }
    ]
  },
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/Holiday3.png', thumbnailSrc: './photos/gallery-thumbnails/Holiday3.webp', displaySrc: './photos/gallery-display/Holiday3.webp', alt: 'Neosense Integrated Solutions holiday social media post 3', width: 570, height: 570 }
    ]
  }
];

const jkopiArtworks = [
  {
    layout: 'folder-portrait',
    photos: [
      { src: './photos/Artboard 1.png', thumbnailSrc: './photos/gallery-thumbnails/Artboard-1.webp', displaySrc: './photos/gallery-display/Artboard-1.webp', alt: 'J.KOPI social media carousel, slide 1', width: 1080, height: 1350 },
      { src: './photos/Artboard 2.png', thumbnailSrc: './photos/gallery-thumbnails/Artboard-2.webp', displaySrc: './photos/gallery-display/Artboard-2.webp', alt: 'J.KOPI social media carousel, slide 2', width: 1080, height: 1350 },
      { src: './photos/Artboard 3.png', thumbnailSrc: './photos/gallery-thumbnails/Artboard-3.webp', displaySrc: './photos/gallery-display/Artboard-3.webp', alt: 'J.KOPI social media carousel, slide 3', width: 1080, height: 1350 },
      { src: './photos/Artboard 4.png', thumbnailSrc: './photos/gallery-thumbnails/Artboard-4.webp', displaySrc: './photos/gallery-display/Artboard-4.webp', alt: 'J.KOPI social media carousel, slide 4', width: 1080, height: 1350 }
    ]
  },
  {
    layout: 'folder-portrait',
    photos: [
      { src: './photos/JKOPI Panel1.png', thumbnailSrc: './photos/gallery-thumbnails/JKOPI-Panel1.webp', displaySrc: './photos/gallery-display/JKOPI-Panel1.webp', alt: 'J.KOPI panel carousel, slide 1', width: 407, height: 509 },
      { src: './photos/JKOPI Panel2.png', thumbnailSrc: './photos/gallery-thumbnails/JKOPI-Panel2.webp', displaySrc: './photos/gallery-display/JKOPI-Panel2.webp', alt: 'J.KOPI panel carousel, slide 2', width: 407, height: 509 },
      { src: './photos/JKOPI Panel3.png', thumbnailSrc: './photos/gallery-thumbnails/JKOPI-Panel3.webp', displaySrc: './photos/gallery-display/JKOPI-Panel3.webp', alt: 'J.KOPI panel carousel, slide 3', width: 407, height: 509 },
      { src: './photos/JKOPI Panel4.png', thumbnailSrc: './photos/gallery-thumbnails/JKOPI-Panel4.webp', displaySrc: './photos/gallery-display/JKOPI-Panel4.webp', alt: 'J.KOPI panel carousel, slide 4', width: 407, height: 509 }
    ]
  },
  {
    layout: 'folder-story',
    photos: [
      { src: './photos/Story1.png', thumbnailSrc: './photos/gallery-thumbnails/Story1.webp', displaySrc: './photos/gallery-display/Story1.webp', alt: 'J.KOPI story carousel, slide 1', width: 1078, height: 1916 },
      { src: './photos/Story2.png', thumbnailSrc: './photos/gallery-thumbnails/Story2.webp', displaySrc: './photos/gallery-display/Story2.webp', alt: 'J.KOPI story carousel, slide 2', width: 1078, height: 1916 }
    ]
  },
  {
    layout: 'single-story',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/Story3.png', thumbnailSrc: './photos/gallery-thumbnails/Story3.webp', displaySrc: './photos/gallery-display/Story3.webp', alt: 'J.KOPI story post 3', width: 1078, height: 1916 }
    ]
  },
  {
    layout: 'single-story',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/Story4.png', thumbnailSrc: './photos/gallery-thumbnails/Story4.webp', displaySrc: './photos/gallery-display/Story4.webp', alt: 'J.KOPI story post 4', width: 1078, height: 1916 }
    ]
  }
];

const beautyPoutArtworks = [
  {
    layout: 'single',
    preserveAspectRatio: true,
    photos: [
      { src: './photos/BP0.png', thumbnailSrc: './photos/gallery-thumbnails/BP0.webp', displaySrc: './photos/gallery-display/BP0.webp', alt: 'Beauty Pout promotional artwork', width: 668, height: 668 }
    ]
  },
  {
    layout: 'folder-square',
    photos: [
      { src: './photos/BP1.png', thumbnailSrc: './photos/gallery-thumbnails/BP1.webp', displaySrc: './photos/gallery-display/BP1.webp', alt: 'Beauty Pout social media carousel, slide 1', width: 675, height: 674 },
      { src: './photos/BP2.png', thumbnailSrc: './photos/gallery-thumbnails/BP2.webp', displaySrc: './photos/gallery-display/BP2.webp', alt: 'Beauty Pout social media carousel, slide 2', width: 676, height: 675 },
      { src: './photos/BP3.png', thumbnailSrc: './photos/gallery-thumbnails/BP3.webp', displaySrc: './photos/gallery-display/BP3.webp', alt: 'Beauty Pout social media carousel, slide 3', width: 675, height: 675 },
      { src: './photos/BP4.png', thumbnailSrc: './photos/gallery-thumbnails/BP4.webp', displaySrc: './photos/gallery-display/BP4.webp', alt: 'Beauty Pout social media carousel, slide 4', width: 672, height: 671 }
    ]
  }
];

const artworkSets = {
  css: schoolOrganizationArtworks,
  'creative-compositing': creativeCompositingArtworks,
  neosense: neosenseArtworks,
  jkopi: jkopiArtworks,
  'beauty-pout': beautyPoutArtworks
};
const artworks = artworkSets[projectId];

let activePhotos = artworks[0].photos;

function openPhotoViewer(index, trigger, photos){
  cancelCarouselTransition();
  activePhotos = photos;
  renderCarousel(index);
  if (!photoLightbox.open) photoLightbox.showModal();
  lastPhotoTrigger = trigger;
}

function createPhotoButton(photo, photoIndex, artworkNumber, photos, className){
  const button = document.createElement('button');
  button.className = className;
  button.type = 'button';
  if (photo.width && photo.height){
    button.style.aspectRatio = `${photo.width} / ${photo.height}`;
  }
  const photoLabel = photos.length > 1 ? `, photo ${photoIndex + 1}` : '';
  button.setAttribute(
    'aria-label',
    `View Artwork ${String(artworkNumber).padStart(2, '0')}${photoLabel}: ${photo.alt}`
  );

  const image = document.createElement('img');
  image.alt = '';
  image.loading = 'lazy';
  image.decoding = 'async';
  image.addEventListener('error', () => {
    if (photo.thumbnailSrc && image.dataset.fallbackAttempted !== 'true'){
      image.dataset.fallbackAttempted = 'true';
      console.warn('Optimized gallery thumbnail failed to load; using the original image.', photo.thumbnailSrc);
      image.src = photo.src;
      return;
    }
    console.error('Gallery thumbnail could not be loaded.', image.currentSrc || image.src);
  });
  image.src = photo.thumbnailSrc || photo.src;
  button.appendChild(image);
  button.addEventListener('click', () => openPhotoViewer(photoIndex, button, photos));
  return button;
}

artworks.forEach((artwork, artworkIndex) => {
  const artworkNumber = artworkIndex + 1;
  const card = document.createElement('article');
  if (artwork.layout.startsWith('folder')){
    card.className = `gallery-item gallery-folder gallery-${artwork.layout}`;
  } else {
    card.className = `gallery-item gallery-${artwork.layout}`;
  }
  if (artwork.layout.startsWith('single-')){
    card.classList.add('gallery-single');
  }

  if (artwork.layout.startsWith('folder')){
    const stage = document.createElement('div');
    stage.className = 'folder-stage';
    artwork.photos.forEach((photo, photoIndex) => {
      stage.appendChild(createPhotoButton(
        photo,
        photoIndex,
        artworkNumber,
        artwork.photos,
        `folder-photo folder-photo-${photoIndex + 1}`
      ));
    });
    card.appendChild(stage);
  } else {
    if (artwork.preserveAspectRatio){
      card.classList.add('gallery-single-natural');
    }
    const photoButton = createPhotoButton(
      artwork.photos[0],
      0,
      artworkNumber,
      artwork.photos,
      'gallery-single-photo'
    );
    if (artwork.layout === 'single-portrait'){
      photoButton.style.removeProperty('aspect-ratio');
    }
    card.appendChild(photoButton);
  }

  galleryGrid.appendChild(card);
});

const photoLightbox = document.getElementById('photoLightbox');
const lightboxViewer = document.getElementById('lightboxViewer');
const lightboxCarouselViewport = document.getElementById('lightboxCarouselViewport');
const lightboxTrack = document.getElementById('lightboxTrack');
const lightboxDots = document.getElementById('lightboxDots');
const previousPhotoButton = document.getElementById('previousPhoto');
const nextPhotoButton = document.getElementById('nextPhoto');
const zoomPhotoButton = document.getElementById('zoomPhoto');
let currentPhoto = 0;
let activePhysicalSlide = 0;
let zoomLevel = 1;
let panX = 0;
let panY = 0;
let pointerStart = null;
let lastPhotoTrigger = null;
let photoTransitioning = false;
const queuedPhotoNavigation = [];

function cancelCarouselTransition(){
  photoTransitioning = false;
  pointerStart = null;
  queuedPhotoNavigation.length = 0;
  zoomLevel = 1;
  panX = 0;
  panY = 0;
  lightboxTrack.querySelectorAll('img').forEach(image => {
    image.style.transform = '';
  });
  zoomPhotoButton.disabled = false;
  activePhysicalSlide = activePhotos.length > 1 ? currentPhoto + 1 : 0;
  lightboxTrack.style.transition = 'none';
  positionCarouselTrack();
  lightboxTrack.offsetWidth;
  lightboxTrack.style.transition = '';
  updateZoom();
}

function normalizePhotoIndex(index){
  return ((index % activePhotos.length) + activePhotos.length) % activePhotos.length;
}

function getPhysicalSlide(physicalIndex = activePhysicalSlide){
  return lightboxTrack.children[physicalIndex] || null;
}

function getPhysicalImage(physicalIndex = activePhysicalSlide){
  return getPhysicalSlide(physicalIndex)?.querySelector('img') || null;
}

function updateZoom(){
  const image = getPhysicalImage();
  if (!image) return;
  const isZoomed = zoomLevel > 1;
  image.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomLevel})`;
  lightboxCarouselViewport.classList.toggle('is-zoomed', isZoomed);
  if (!isZoomed) lightboxCarouselViewport.classList.remove('is-panning');
  zoomPhotoButton.classList.toggle('is-zoomed', isZoomed);
  zoomPhotoButton.disabled = photoTransitioning;
  zoomPhotoButton.setAttribute('aria-pressed', String(isZoomed));
  zoomPhotoButton.setAttribute('aria-label', isZoomed ? 'Zoom out' : 'Zoom in');
  zoomPhotoButton.title = isZoomed ? 'Zoom out' : 'Zoom in';
}

function setCarouselViewportSize(physicalIndex){
  const slide = getPhysicalSlide(physicalIndex);
  if (!slide) return;
  const width = slide.offsetWidth;
  const height = slide.offsetHeight;
  if (!width || !height) return;
  lightboxCarouselViewport.style.width = `${width}px`;
  lightboxCarouselViewport.style.height = `${height}px`;
  lightboxCarouselViewport.scrollLeft = 0;
  lightboxCarouselViewport.scrollTop = 0;
  const viewerStyle = window.getComputedStyle(lightboxViewer);
  const gap = parseFloat(viewerStyle.columnGap) || 0;
  const borderWidth = (parseFloat(viewerStyle.borderLeftWidth) || 0)
    + (parseFloat(viewerStyle.borderRightWidth) || 0);
  const visibleArrows = Number(!previousPhotoButton.hidden) + Number(!nextPhotoButton.hidden);
  const arrowWidth = (previousPhotoButton.hidden ? 0 : previousPhotoButton.offsetWidth)
    + (nextPhotoButton.hidden ? 0 : nextPhotoButton.offsetWidth);
  lightboxViewer.style.width = `${width + arrowWidth + gap * visibleArrows + borderWidth}px`;
}

function positionCarouselTrack(){
  const slide = getPhysicalSlide();
  if (slide){
    lightboxTrack.style.transform = `translate3d(${-slide.offsetLeft}px, 0, 0)`;
  }
}

function updateCarouselIndicators(){
  Array.from(lightboxTrack.children).forEach(slide => {
    const isActive = slide.dataset.clone !== 'true'
      && Number(slide.dataset.photoIndex) === currentPhoto;
    slide.setAttribute('aria-hidden', String(!isActive));
  });
  lightboxDots.querySelectorAll('button').forEach((button, index) => {
    if (index === currentPhoto){
      button.setAttribute('aria-current', 'true');
    } else {
      button.removeAttribute('aria-current');
    }
  });
}

function sizeCarouselSlide(slide, photo, image){
  const naturalWidth = image.naturalWidth || photo.width;
  const naturalHeight = image.naturalHeight || photo.height;
  if (!naturalWidth || !naturalHeight) return;
  const slideStyle = window.getComputedStyle(slide);
  const maxWidth = parseFloat(slideStyle.maxWidth) || naturalWidth;
  const maxHeight = parseFloat(slideStyle.maxHeight) || naturalHeight;
  const scale = Math.min(1, maxWidth / naturalWidth, maxHeight / naturalHeight);
  const displayWidth = naturalWidth * scale;
  const displayHeight = naturalHeight * scale;
  slide.style.width = `${displayWidth}px`;
  slide.style.height = `${displayHeight}px`;
  image.style.width = `${displayWidth}px`;
  image.style.height = `${displayHeight}px`;
}

function createCarouselSlide(photo, photoIndex, clone, physicalIndex){
  const slide = document.createElement('div');
  slide.className = 'lightbox-slide';
  slide.dataset.photoIndex = String(photoIndex);
  slide.dataset.clone = String(clone);
  slide.dataset.physicalIndex = String(physicalIndex);
  slide.setAttribute('aria-hidden', String(clone || photoIndex !== currentPhoto));

  const image = document.createElement('img');
  image.alt = clone ? '' : photo.alt;
  image.draggable = false;
  image.decoding = 'async';
  image.addEventListener('load', () => {
    sizeCarouselSlide(slide, photo, image);
    if (physicalIndex === activePhysicalSlide){
      setCarouselViewportSize(physicalIndex);
    }
    if (!photoTransitioning){
      positionCarouselTrack();
    }
  });
  image.addEventListener('error', () => {
    console.error('Gallery artwork could not be loaded.', image.currentSrc || image.src);
  });
  slide.appendChild(image);
  image.src = photo.src;
  return slide;
}

function renderCarousel(index){
  lightboxTrack.replaceChildren();
  lightboxDots.replaceChildren();
  const hasMultiplePhotos = activePhotos.length > 1;
  previousPhotoButton.hidden = !hasMultiplePhotos;
  nextPhotoButton.hidden = !hasMultiplePhotos;
  lightboxDots.hidden = !hasMultiplePhotos;
  currentPhoto = normalizePhotoIndex(index);
  activePhysicalSlide = hasMultiplePhotos ? currentPhoto + 1 : 0;

  if (hasMultiplePhotos){
    const clone = createCarouselSlide(
      activePhotos[activePhotos.length - 1],
      activePhotos.length - 1,
      true,
      0
    );
    lightboxTrack.appendChild(clone);
    sizeCarouselSlide(clone, activePhotos[activePhotos.length - 1], clone.querySelector('img'));
  }
  activePhotos.forEach((photo, photoIndex) => {
    const physicalIndex = hasMultiplePhotos ? photoIndex + 1 : photoIndex;
    const slide = createCarouselSlide(photo, photoIndex, false, physicalIndex);
    lightboxTrack.appendChild(slide);
    sizeCarouselSlide(slide, photo, slide.querySelector('img'));

    if (hasMultiplePhotos){
      const dot = document.createElement('button');
      dot.className = 'lightbox-dot';
      dot.type = 'button';
      dot.setAttribute('aria-label', `Go to photo ${photoIndex + 1} of ${activePhotos.length}`);
      if (photoIndex === currentPhoto){
        dot.setAttribute('aria-current', 'true');
      }
      dot.addEventListener('click', () => navigateToPhoto(photoIndex));
      lightboxDots.appendChild(dot);
    }
  });
  if (hasMultiplePhotos){
    const clone = createCarouselSlide(activePhotos[0], 0, true, activePhotos.length + 1);
    lightboxTrack.appendChild(clone);
    sizeCarouselSlide(clone, activePhotos[0], clone.querySelector('img'));
  }

  setCarouselViewportSize(activePhysicalSlide);
  lightboxTrack.style.transition = 'none';
  positionCarouselTrack();
  lightboxTrack.offsetWidth;
  lightboxTrack.style.transition = '';
  updateCarouselIndicators();
  updateZoom();
}

function finishCarouselTransition(){
  const lastOriginalSlide = activePhotos.length;
  if (activePhysicalSlide === 0){
    activePhysicalSlide = lastOriginalSlide;
    lightboxTrack.style.transition = 'none';
    positionCarouselTrack();
    lightboxTrack.offsetWidth;
    lightboxTrack.style.transition = '';
  } else if (activePhysicalSlide === lastOriginalSlide + 1){
    activePhysicalSlide = 1;
    lightboxTrack.style.transition = 'none';
    positionCarouselTrack();
    lightboxTrack.offsetWidth;
    lightboxTrack.style.transition = '';
  }
  photoTransitioning = false;
  updateZoom();
  const queuedNavigation = queuedPhotoNavigation.shift();
  if (queuedNavigation && photoLightbox.open){
    navigateToPhoto(queuedNavigation.index, queuedNavigation.direction);
  }
}

lightboxTrack.addEventListener('transitionend', event => {
  if (event.target === lightboxTrack && event.propertyName === 'transform'){
    finishCarouselTransition();
  }
});

function navigateToPhoto(index, direction = 0){
  if (activePhotos.length < 2) return;
  const nextPhotoIndex = normalizePhotoIndex(index);
  if (photoTransitioning){
    queuedPhotoNavigation.push({ index: nextPhotoIndex, direction });
    return;
  }
  if (nextPhotoIndex === currentPhoto) return;

  const previousPhotoIndex = currentPhoto;
  let nextPhysicalSlide = nextPhotoIndex + 1;
  if (nextPhotoIndex === 0 && previousPhotoIndex === activePhotos.length - 1){
    nextPhysicalSlide = activePhotos.length + 1;
  } else if (nextPhotoIndex === activePhotos.length - 1 && previousPhotoIndex === 0){
    nextPhysicalSlide = 0;
  }

  const currentImage = getPhysicalImage();
  if (currentImage) currentImage.style.transform = '';
  zoomLevel = 1;
  panX = 0;
  panY = 0;
  currentPhoto = nextPhotoIndex;
  activePhysicalSlide = nextPhysicalSlide;
  updateCarouselIndicators();
  setCarouselViewportSize(activePhysicalSlide);
  updateZoom();

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion){
    lightboxTrack.style.transition = 'none';
    photoTransitioning = true;
    updateZoom();
    positionCarouselTrack();
    finishCarouselTransition();
    return;
  }
  photoTransitioning = true;
  updateZoom();
  lightboxTrack.style.transition = '';
  positionCarouselTrack();
}

previousPhotoButton.addEventListener('click', () => navigateToPhoto(currentPhoto - 1, -1));
nextPhotoButton.addEventListener('click', () => navigateToPhoto(currentPhoto + 1, 1));
zoomPhotoButton.addEventListener('click', () => {
  if (zoomPhotoButton.disabled) return;
  zoomLevel = zoomLevel > 1 ? 1 : 2;
  panX = 0;
  panY = 0;
  updateZoom();
});
document.getElementById('closeLightbox').addEventListener('click', () => photoLightbox.close());

photoLightbox.addEventListener('close', () => {
  cancelCarouselTransition();
  if (lastPhotoTrigger?.isConnected) lastPhotoTrigger.focus();
});
photoLightbox.addEventListener('click', event => {
  if (event.target === photoLightbox) photoLightbox.close();
});
photoLightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft'){
    event.preventDefault();
    navigateToPhoto(currentPhoto - 1, -1);
  } else if (event.key === 'ArrowRight'){
    event.preventDefault();
    navigateToPhoto(currentPhoto + 1, 1);
  }
});

lightboxViewer.addEventListener('pointerdown', event => {
  if (photoTransitioning || event.button !== 0) return;
  if (event.target instanceof Element && event.target.closest('button')) return;
  if (!lightboxCarouselViewport.contains(event.target)) return;
  if (zoomLevel === 1 && activePhotos.length < 2) return;
  const slide = getPhysicalSlide();
  if (!slide) return;
  pointerStart = {
    mode: zoomLevel > 1 ? 'pan' : 'carousel',
    x: event.clientX,
    y: event.clientY,
    startOffset: -slide.offsetLeft,
    panX,
    panY,
    startedAt: performance.now()
  };
  if (pointerStart.mode === 'pan'){
    lightboxCarouselViewport.classList.add('is-panning');
  }
  lightboxViewer.setPointerCapture(event.pointerId);
});
lightboxViewer.addEventListener('pointermove', event => {
  if (!pointerStart) return;
  const deltaX = event.clientX - pointerStart.x;
  const deltaY = event.clientY - pointerStart.y;
  if (pointerStart.mode === 'pan'){
    const slide = getPhysicalSlide();
    if (!slide) return;
    const maxPanX = slide.offsetWidth * (zoomLevel - 1) / 2;
    const maxPanY = slide.offsetHeight * (zoomLevel - 1) / 2;
    panX = Math.min(maxPanX, Math.max(-maxPanX, pointerStart.panX + deltaX));
    panY = Math.min(maxPanY, Math.max(-maxPanY, pointerStart.panY + deltaY));
    updateZoom();
    return;
  }
  const firstClone = getPhysicalSlide(0);
  const lastClone = getPhysicalSlide(activePhotos.length + 1);
  const maxOffset = firstClone ? -firstClone.offsetLeft : 0;
  const minOffset = lastClone ? -lastClone.offsetLeft : maxOffset;
  const draggedOffset = Math.min(maxOffset, Math.max(minOffset, pointerStart.startOffset + deltaX));
  lightboxTrack.style.transition = 'none';
  lightboxTrack.style.transform = `translate3d(${draggedOffset}px, 0, 0)`;
});
function finishPointerNavigation(event, cancelled = false){
  if (!pointerStart) return;
  const mode = pointerStart.mode;
  if (mode === 'pan'){
    pointerStart = null;
    lightboxCarouselViewport.classList.remove('is-panning');
    updateZoom();
    return;
  }
  const deltaX = event.clientX - pointerStart.x;
  const elapsed = Math.max(1, performance.now() - pointerStart.startedAt);
  const threshold = Math.max(45, Math.min(120, lightboxCarouselViewport.clientWidth * 0.12));
  const isFlick = elapsed < 220 && Math.abs(deltaX) > 20 && Math.abs(deltaX) / elapsed > 0.5;
  pointerStart = null;
  if (!cancelled && (Math.abs(deltaX) > threshold || isFlick)){
    const direction = deltaX < 0 ? 1 : -1;
    navigateToPhoto(currentPhoto + direction, direction);
  } else {
    lightboxTrack.style.transition = '';
    positionCarouselTrack();
  }
}
lightboxViewer.addEventListener('pointerup', event => finishPointerNavigation(event));
lightboxViewer.addEventListener('pointercancel', event => finishPointerNavigation(event, true));
