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
  }
};

const selectedProjectId = new URLSearchParams(window.location.search).get('project');
const projectId = Object.hasOwn(galleryProjects, selectedProjectId) ? selectedProjectId : 'css';
const project = galleryProjects[projectId];
const darkThemeToggle = document.getElementById('darkThemeToggle');
const lightThemeToggle = document.getElementById('lightThemeToggle');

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

const artworkSets = {
  css: schoolOrganizationArtworks,
  'creative-compositing': creativeCompositingArtworks,
  neosense: neosenseArtworks
};
const artworks = artworkSets[projectId];

let activePhotos = artworks[0].photos;

function openPhotoViewer(index, trigger, photos){
  activePhotos = photos;
  showPhoto(index);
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
const lightboxImage = document.getElementById('lightboxImage');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxViewer = document.getElementById('lightboxViewer');
const previousPhotoButton = document.getElementById('previousPhoto');
const nextPhotoButton = document.getElementById('nextPhoto');
let currentPhoto = 0;
let zoomLevel = 1;
let panX = 0;
let panY = 0;
let pointerStart = null;
let draggedImage = false;
let lastPhotoTrigger = null;

function updateZoom(){
  lightboxImage.style.transform = `translate(${panX}px, ${panY}px) scale(${zoomLevel})`;
  lightboxImage.style.cursor = zoomLevel > 1 ? 'zoom-out' : 'zoom-in';
}

function showPhoto(index){
  currentPhoto = (index + activePhotos.length) % activePhotos.length;
  const photo = activePhotos[currentPhoto];
  const hasMultiplePhotos = activePhotos.length > 1;
  previousPhotoButton.hidden = !hasMultiplePhotos;
  nextPhotoButton.hidden = !hasMultiplePhotos;
  delete lightboxImage.dataset.fallbackAttempted;
  lightboxImage.src = photo.displaySrc || photo.src;
  lightboxImage.alt = photo.alt;
  lightboxCounter.textContent = `Photo ${currentPhoto + 1} of ${activePhotos.length}`;
  zoomLevel = 1;
  panX = 0;
  panY = 0;
  updateZoom();
}

lightboxImage.addEventListener('error', () => {
  const photo = activePhotos[currentPhoto];
  if (photo.displaySrc && lightboxImage.dataset.fallbackAttempted !== 'true'){
    lightboxImage.dataset.fallbackAttempted = 'true';
    console.warn('Optimized lightbox image failed to load; using the original image.', photo.displaySrc);
    lightboxImage.src = photo.src;
    return;
  }
  console.error('Gallery artwork could not be loaded.', lightboxImage.currentSrc || lightboxImage.src);
});

function changeZoom(amount){
  zoomLevel = Math.min(4, Math.max(1, zoomLevel + amount));
  if (zoomLevel === 1){
    panX = 0;
    panY = 0;
  }
  updateZoom();
}

previousPhotoButton.addEventListener('click', () => showPhoto(currentPhoto - 1));
nextPhotoButton.addEventListener('click', () => showPhoto(currentPhoto + 1));
document.getElementById('closeLightbox').addEventListener('click', () => photoLightbox.close());

photoLightbox.addEventListener('close', () => {
  if (lastPhotoTrigger?.isConnected) lastPhotoTrigger.focus();
});
photoLightbox.addEventListener('click', event => {
  if (event.target === photoLightbox) photoLightbox.close();
});
photoLightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft'){
    event.preventDefault();
    showPhoto(currentPhoto - 1);
  } else if (event.key === 'ArrowRight'){
    event.preventDefault();
    showPhoto(currentPhoto + 1);
  }
});

lightboxViewer.addEventListener('wheel', event => {
  event.preventDefault();
  changeZoom(event.deltaY < 0 ? 0.25 : -0.25);
}, { passive: false });

lightboxImage.addEventListener('click', () => {
  if (draggedImage){
    draggedImage = false;
    return;
  }
  if (zoomLevel > 1){
    zoomLevel = 1;
    panX = 0;
    panY = 0;
  } else {
    zoomLevel = 2;
  }
  updateZoom();
});

lightboxViewer.addEventListener('pointerdown', event => {
  pointerStart = { x: event.clientX, y: event.clientY, panX, panY };
  draggedImage = false;
  if (zoomLevel > 1 && event.pointerType === 'mouse' && lightboxImage.contains(event.target)){
    lightboxImage.setPointerCapture(event.pointerId);
    lightboxImage.style.cursor = 'grabbing';
  }
});
lightboxViewer.addEventListener('pointermove', event => {
  if (!pointerStart) return;
  const deltaX = event.clientX - pointerStart.x;
  const deltaY = event.clientY - pointerStart.y;
  if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3){
    draggedImage = true;
  }
  if (zoomLevel > 1 && lightboxImage.hasPointerCapture(event.pointerId)){
    panX = pointerStart.panX + deltaX;
    panY = pointerStart.panY + deltaY;
    updateZoom();
    lightboxImage.style.cursor = 'grabbing';
  }
});
lightboxViewer.addEventListener('pointerup', event => {
  if (!pointerStart) return;
  const deltaX = event.clientX - pointerStart.x;
  if (zoomLevel === 1 && Math.abs(deltaX) > 55){
    showPhoto(currentPhoto + (deltaX < 0 ? 1 : -1));
  }
  pointerStart = null;
  if (zoomLevel > 1) updateZoom();
});
