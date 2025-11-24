/**
 * ArchHost - Main JavaScript
 * Handles search, filtering, and dynamic content generation
 */

let architectsData = [];
let filteredData = [];
let currentFilter = 'all';
let currentLetter = 'all';
let currentView = 'grid';

// Load data on page load
document.addEventListener('DOMContentLoaded', async () => {
  await loadArchitects();
  updateStats();
  renderArchitects();
  renderSidebar();
});

// Load architects data from JSON
async function loadArchitects() {
  try {
    const response = await fetch('data/architects.json');
    architectsData = await response.json();
    filteredData = [...architectsData];
    console.log(`✓ Loaded ${architectsData.length} architects`);
  } catch (error) {
    console.error('Failed to load architects data:', error);
    showError('Failed to load architects. Please refresh the page.');
  }
}

// Update statistics
function updateStats() {
  const enhanced = architectsData.filter(a => a.build_status === 'enhanced').length;
  document.getElementById('total-count').textContent = architectsData.length;
  document.getElementById('enhanced-count').textContent = enhanced;

  // Animate counter
  animateCounter('total-count', architectsData.length);
  animateCounter('enhanced-count', enhanced);
}

// Animate counter from 0 to target
function animateCounter(elementId, target) {
  const element = document.getElementById(elementId);
  let current = 0;
  const increment = target / 50;
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = target;
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current);
    }
  }, 20);
}

// Render architect cards
function renderArchitects() {
  const grid = document.getElementById('architects-grid');
  const loading = document.getElementById('loading');
  const noResults = document.getElementById('no-results');

  loading.classList.add('hidden');

  if (filteredData.length === 0) {
    grid.classList.add('hidden');
    noResults.classList.remove('hidden');
    return;
  }

  noResults.classList.add('hidden');
  grid.classList.remove('hidden');

  grid.innerHTML = filteredData.map((architect, index) => `
    <div class="architect-card card bg-base-100 shadow-xl card-fade-in" onclick="openWebsite('${architect.slug}')">
      <figure class="relative overflow-hidden h-48">
        ${architect.thumbnail
          ? `<img src="${architect.thumbnail}" alt="${architect.name}" class="w-full h-full object-cover" />`
          : `<div class="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
               <i class="fas fa-building text-6xl text-base-300"></i>
             </div>`
        }
        <div class="absolute top-2 right-2">
          ${architect.build_status === 'enhanced'
            ? '<span class="badge badge-enhanced"><i class="fas fa-star mr-1"></i>Premium</span>'
            : architect.build_status === 'built'
            ? '<span class="badge badge-built">Built</span>'
            : '<span class="badge badge-ghost">Pending</span>'
          }
        </div>
      </figure>
      <div class="card-body">
        <h3 class="card-title text-lg">
          ${architect.name}
          <span class="status-indicator status-${architect.build_status}"></span>
        </h3>
        <div class="text-sm text-base-content/70 space-y-1">
          <p><i class="fas fa-map-marker-alt text-primary mr-2"></i>${architect.location}</p>
          <p><i class="fas fa-user text-primary mr-2"></i>${architect.founder}</p>
          <p><i class="fas fa-briefcase text-primary mr-2"></i>${architect.experience}+ years</p>
        </div>
        <div class="card-actions justify-between items-center mt-3">
          <div class="flex flex-wrap gap-1">
            ${architect.specialization.slice(0, 2).map(spec =>
              `<span class="badge badge-sm badge-outline">${spec}</span>`
            ).join('')}
          </div>
          <button class="btn btn-primary btn-sm">
            View Site <i class="fas fa-arrow-right ml-1"></i>
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

// Render sidebar list
function renderSidebar() {
  const sidebar = document.getElementById('sidebar-list');
  const grouped = {};

  // Group by first letter
  filteredData.forEach(arch => {
    const letter = arch.name[0].toUpperCase();
    if (!grouped[letter]) grouped[letter] = [];
    grouped[letter].push(arch);
  });

  // Sort letters
  const letters = Object.keys(grouped).sort();

  sidebar.innerHTML = letters.map(letter => `
    <li class="menu-title">${letter}</li>
    ${grouped[letter].map(arch => `
      <li>
        <a onclick="openWebsite('${arch.slug}')" class="text-sm">
          <span class="status-indicator status-${arch.build_status}"></span>
          ${arch.name}
        </a>
      </li>
    `).join('')}
  `).join('');
}

// Open architect website
function openWebsite(slug) {
  const architect = architectsData.find(a => a.slug === slug);
  if (!architect) return;

  if (architect.build_status === 'pending') {
    alert('This website is still being built. Please check back later.');
    return;
  }

  // Get current origin and construct full URL
  const fullUrl = `${window.location.origin}/${architect.website_path}`;

  // Open in new tab
  window.open(fullUrl, '_blank');
}

// Search functionality
function searchArchitects() {
  const searchInput = document.getElementById('search-input-desktop').value ||
                     document.getElementById('search-input-mobile').value;
  const query = searchInput.toLowerCase().trim();

  if (!query) {
    filteredData = [...architectsData];
  } else {
    filteredData = architectsData.filter(arch =>
      arch.name.toLowerCase().includes(query) ||
      arch.location.toLowerCase().includes(query) ||
      arch.founder.toLowerCase().includes(query) ||
      arch.specialization.some(spec => spec.toLowerCase().includes(query)) ||
      arch.style.toLowerCase().includes(query)
    );
  }

  applyFilters();
  renderArchitects();
  renderSidebar();
}

// Listen to search input changes
document.addEventListener('DOMContentLoaded', () => {
  const desktopSearch = document.getElementById('search-input-desktop');
  const mobileSearch = document.getElementById('search-input-mobile');

  if (desktopSearch) {
    desktopSearch.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') searchArchitects();
    });
  }

  if (mobileSearch) {
    mobileSearch.addEventListener('keyup', (e) => {
      if (e.key === 'Enter') searchArchitects();
    });
  }
});

// Filter by category
function filterBy(category) {
  currentFilter = category;
  searchArchitects(); // Re-run search with new filter
}

// Apply additional filters
function applyFilters() {
  if (currentFilter !== 'all') {
    if (currentFilter === 'enhanced') {
      filteredData = filteredData.filter(a => a.build_status === 'enhanced');
    } else if (currentFilter === 'residential' || currentFilter === 'commercial' || currentFilter === 'sustainable') {
      filteredData = filteredData.filter(a =>
        a.specialization.some(spec =>
          spec.toLowerCase().includes(currentFilter)
        )
      );
    }
  }

  if (currentLetter !== 'all') {
    filteredData = filteredData.filter(a =>
      a.name[0].toUpperCase() === currentLetter
    );
  }
}

// Filter by first letter
function filterByLetter(letter) {
  currentLetter = letter;

  // Update button states
  document.querySelectorAll('.letter-filter-active').forEach(btn => {
    btn.classList.remove('letter-filter-active', 'btn-primary');
  });

  event.target.classList.add('letter-filter-active', 'btn-primary');

  searchArchitects();
}

// Toggle view (grid/list)
function toggleView(view) {
  currentView = view;
  const grid = document.getElementById('architects-grid');

  if (view === 'list') {
    grid.classList.add('list-view');
  } else {
    grid.classList.remove('list-view');
  }

  // Update button states
  document.querySelectorAll('.btn-group .btn').forEach(btn => {
    btn.classList.remove('btn-active');
  });
  event.target.classList.add('btn-active');
}

// Show error message
function showError(message) {
  const grid = document.getElementById('architects-grid');
  const loading = document.getElementById('loading');

  loading.classList.add('hidden');
  grid.classList.remove('hidden');
  grid.innerHTML = `
    <div class="col-span-full text-center py-12">
      <i class="fas fa-exclamation-triangle text-6xl text-error mb-4"></i>
      <p class="text-xl text-error">${message}</p>
    </div>
  `;
}

// Theme toggle
document.querySelector('.fa-moon')?.parentElement.addEventListener('click', () => {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'luxury' ? 'night' : 'luxury';
  html.setAttribute('data-theme', newTheme);

  // Change icon
  const icon = document.querySelector('.fa-moon');
  if (icon) {
    icon.classList.toggle('fa-moon');
    icon.classList.toggle('fa-sun');
  }
});

// Sort functionality (optional enhancement)
function sortBy(criteria) {
  switch(criteria) {
    case 'name':
      filteredData.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'experience':
      filteredData.sort((a, b) => b.experience - a.experience);
      break;
    case 'location':
      filteredData.sort((a, b) => a.location.localeCompare(b.location));
      break;
  }
  renderArchitects();
}

// Export for debugging
window.ArchHost = {
  architectsData,
  filteredData,
  searchArchitects,
  filterBy,
  filterByLetter,
  toggleView,
  openWebsite
};

console.log('✓ ArchHost initialized');
