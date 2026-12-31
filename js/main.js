'use strict';

const root = document.documentElement;
const sectionTemplate = document.querySelector('#section-template');
const dishTemplate = document.querySelector('#dish-template');
const menuSections = document.querySelector('#menu-sections');
const categoryNav = document.querySelector('.categories');
const categoryInner = document.querySelector('.category-inner');
const languageSwitch = document.querySelector('.language-switch');
const languageButtons = [...languageSwitch.querySelectorAll('button')];
const printButton = document.querySelector('.print-button');
const priceFormats = {
  en: new Intl.NumberFormat('en-IQ'),
  ar: new Intl.NumberFormat('ar-IQ-u-nu-latn')
};
const categories = [];
const images = [...document.querySelectorAll('.print-cover img')].filter(image => image.hasAttribute('src'));

function renderImage(container, source, arabicName, lazy = false) {
  const image = container.querySelector('img') ?? container.appendChild(document.createElement('img'));
  if (lazy) image.loading = 'lazy';
  image.addEventListener('error', () => {
    container.classList.add('image-unavailable');
    for (const [language, label] of [['en', source.placeholder], ['ar', 'الصورة قيد الإعداد · ' + arabicName]]) {
      const notice = document.createElement('span');
      notice.lang = language;
      notice.dir = language === 'ar' ? 'rtl' : 'ltr';
      notice.textContent = label;
      container.append(notice);
    }
  }, { once: true });
  image.src = source.path;
  images.push(image);
}

function setBilingual(element, english, arabic) {
  element.querySelector('[lang="en"]').textContent = english;
  element.querySelector('[lang="ar"]').textContent = arabic;
}

renderImage(document.querySelector('#masthead-food'), menuData.cover, 'بيتزا وباستا');
renderImage(document.querySelector('#print-food'), menuData.cover, 'بيتزا وباستا', true);

for (const [categoryIndex, category] of menuData.categories.entries()) {
  const section = sectionTemplate.content.firstElementChild.cloneNode(true);
  section.id = category.id;
  const heading = section.querySelector('h2');
  heading.id = category.id + '-heading';
  section.setAttribute('aria-labelledby', heading.id);
  setBilingual(heading, category.en, category.ar);
  const list = section.querySelector('.dish-spread');

  for (const [itemIndex, item] of category.items.entries()) {
    const dish = dishTemplate.content.firstElementChild.cloneNode(true);
    setBilingual(dish.querySelector('h3'), item.en, item.ar);
    dish.querySelector('.description-en').textContent = item.descriptionEn;
    dish.querySelector('.description-ar').textContent = item.descriptionAr;
    if (menuData.showPrices) {
      const price = dish.querySelector('.price');
      setBilingual(price, priceFormats.en.format(item.price) + ' IQD', priceFormats.ar.format(item.price) + ' د.ع');
      price.hidden = false;
    }
    const photo = dish.querySelector('.dish-photo');
    const lazy = categoryIndex > 0 || itemIndex > 1;
    renderImage(photo, item.image, item.ar, lazy);
    if (item.garnish) {
      const garnish = document.createElement('img');
      garnish.className = 'dish-garnish';
      garnish.alt = '';
      garnish.decoding = 'async';
      if (lazy) garnish.loading = 'lazy';
      garnish.addEventListener('error', () => garnish.remove(), { once: true });
      garnish.src = item.garnish;
      photo.append(garnish);
      images.push(garnish);
    }
    list.append(dish);
  }

  const link = document.createElement('a');
  link.href = '#' + category.id;
  for (const language of ['en', 'ar']) {
    const label = document.createElement('span');
    label.lang = language;
    label.dir = language === 'ar' ? 'rtl' : 'ltr';
    label.textContent = category[language];
    link.append(label);
  }
  categoryInner.append(link);
  menuSections.append(section);
  categories.push({ section, link });
}

function selectLanguage(language) {
  root.lang = language;
  root.dir = language === 'ar' ? 'rtl' : 'ltr';
  document.title = language === 'ar' ? 'قائمة بينو بيتزا' : 'Pino Pizza | Menu';
  languageSwitch.setAttribute('aria-label', language === 'ar' ? 'لغة القائمة' : 'Menu language');
  categoryNav.setAttribute('aria-label', language === 'ar' ? 'أقسام القائمة' : 'Menu categories');
  for (const button of languageButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  queueCategoryUpdate();
}

let activeLink;
let scrollFrame = 0;
function updateCategory() {
  scrollFrame = 0;
  const threshold = categoryNav.getBoundingClientRect().bottom + 28;
  const current = categories.findLast(({ section }) => section.getBoundingClientRect().top <= threshold) ?? categories[0];
  if (current.link === activeLink) return;
  activeLink?.removeAttribute('aria-current');
  current.link.setAttribute('aria-current', 'location');
  activeLink = current.link;
}

function queueCategoryUpdate() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateCategory);
}

let preferredLanguage = 'ar';
try {
  if (localStorage.getItem('pino-language') === 'en') preferredLanguage = 'en';
} catch {
  // The menu still switches language if browser storage is unavailable.
}
selectLanguage(preferredLanguage);

for (const button of languageButtons) {
  button.addEventListener('click', () => {
    const language = button.dataset.language;
    const visibleDish = [...document.querySelectorAll('.dish')].find((dish) => (
      dish.getBoundingClientRect().bottom > categoryNav.getBoundingClientRect().bottom
    ));
    const previousTop = visibleDish?.getBoundingClientRect().top;
    selectLanguage(language);
    if (visibleDish) {
      const offset = visibleDish.getBoundingClientRect().top - previousTop;
      window.scrollBy({ top: offset, behavior: 'instant' });
    }
    try {
      localStorage.setItem('pino-language', language);
    } catch {
      // Storage is optional when the menu is opened from a local file.
    }
  });
}

window.addEventListener('scroll', queueCategoryUpdate, { passive: true });
window.addEventListener('resize', queueCategoryUpdate, { passive: true });

function preparePrintImages() {
  for (const image of images) image.loading = 'eager';
}

window.addEventListener('beforeprint', preparePrintImages);
printButton.hidden = false;
printButton.addEventListener('click', async () => {
  printButton.disabled = true;
  try {
    preparePrintImages();
    await Promise.allSettled([...images.map((image) => image.decode()), document.fonts.ready]);
    window.print();
  } finally {
    printButton.disabled = false;
  }
});


