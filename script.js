// Product Load
let allProducts = [];

fetch('products.json')
  .then(res => res.json())
  .then(products => {
    allProducts = products;
    displayProducts(products);
  });

function displayProducts(products) {
  const grid = document.getElementById('product-grid');
  const modal = document.getElementById('modal');
  const modalImage = document.getElementById('modal-image');
  const modalName = document.getElementById('modal-name');
  const modalDimensions = document.getElementById('modal-dimensions');
  const modalClose = document.getElementById('modal-close');
  const modalPrice = document.getElementById('modal-price');

  grid.innerHTML = '';

  products.forEach(product => {
    const card = document.createElement('div');
    card.className = 'card shadow rounded-lg overflow-hidden hover:scale-105 transform transition cursor-pointer';

    const isDark = document.body.classList.contains('dark-mode');
    const priceColor = isDark ? 'text-white-400' : 'text-Amber-400';

    card.innerHTML = `
      <div class="h-60 flex items-center justify-center">
        <img src="${product.image}" alt="${product.name}" class="max-h-full max-w-full object-contain">
      </div>
      <div class="p-4">
        <h3 class="text-lg font-bold">${product.name}</h3>
        <p class="text-sm opacity-80">${product.dimensions}</p>
        <p class="text-xl font-extrabold ${priceColor} mt-2 price-tag">&#8377;${product.price}</p>
      </div>
    `;

    card.addEventListener('click', () => {
      modalImage.src = product.image;
      modalName.textContent = product.name;
      modalDimensions.textContent = product.dimensions;
      modalPrice.innerHTML = `<span class="text-xl font-extrabold ${priceColor}">&#8377;${product.price}</span>`;
      modal.classList.remove('hidden');
    });

    grid.appendChild(card);
  });

  modalClose.addEventListener('click', () => {
    modal.classList.add('hidden');
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.classList.add('hidden');
    }
  });
}

// Search Filter
document.getElementById('searchInput').addEventListener('input', (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = allProducts.filter(product =>
    product.name.toLowerCase().includes(keyword)
  );
  displayProducts(filtered);
});

// Theme Toggle
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

function applyTheme(theme) {
  const icon = theme === 'dark' ? '☀️' : '🌙';
  toggleBtn.innerHTML = icon;

  if (theme === 'dark') {
    body.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');
  } else {
    body.classList.remove('dark-mode');
    localStorage.setItem('theme', 'light');
  }

  // Update price color dynamically
  displayProducts(allProducts);
}

// Load saved theme
const saved = localStorage.getItem('theme') || 'light';
applyTheme(saved);

toggleBtn.addEventListener('click', () => {
  const current = body.classList.contains('dark-mode') ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
});
