import json
import os
import re
from datetime import datetime

def slugify(text):
    text = text.lower().strip()
    text = re.sub(r'[^\w\s-]', '', text)
    text = re.sub(r'[-\s]+', '-', text)
    return text

def generate_portfolio():
    json_path = "bussines detail for gym/delhi_gyms_enriched_20251208_105108.json"
    output_dir = "generated-gym-websites"

    print("Loading gym data...")
    with open(json_path, 'r', encoding='utf-8') as f:
        gyms = json.load(f)

    print("Found " + str(len(gyms)) + " gyms")

    # Build gym cards HTML
    gym_cards = ''
    localities = set()

    for i, gym in enumerate(gyms):
        original = gym.get('original_data', {})
        content = gym.get('website_content', {})
        gym_info = content.get('gym_info', {})

        name = gym_info.get('name', original.get('name', 'Gym'))
        locality = gym_info.get('locality', original.get('locality', 'Delhi'))
        city = gym_info.get('city', original.get('city', 'Delhi'))
        rating = original.get('rating', '4.5')
        reviews = original.get('review_count', '0')
        slug = slugify(name)

        localities.add(locality)

        # Color based on index
        colors = ['#FF4500', '#00C853', '#1E90FF', '#9C27B0', '#F44336', '#FF9800', '#00BFA5', '#3F51B5', '#E91E63', '#607D8B']
        color = colors[i % len(colors)]

        gym_cards += '''
        <div class="gym-card" data-locality="''' + locality + '''" data-name="''' + name.lower() + '''">
            <div class="card-header" style="background: linear-gradient(135deg, ''' + color + ''', #1a1a1a)">
                <div class="card-number">''' + str(i + 1).zfill(3) + '''</div>
                <div class="card-rating">''' + str(rating) + ''' <span class="star">&#9733;</span></div>
            </div>
            <div class="card-body">
                <h3>''' + name + '''</h3>
                <p class="location"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg> ''' + locality + ''', ''' + city + '''</p>
                <p class="reviews">''' + str(reviews) + ''' reviews</p>
            </div>
            <a href="''' + output_dir + '''/''' + slug + '''/index.html" class="card-link" target="_blank">
                <span>View Website</span>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M7 17L17 7M17 7H7M17 7v10"/></svg>
            </a>
        </div>'''

    # Build locality filter options
    locality_options = '<option value="all">All Localities</option>'
    for loc in sorted(localities):
        if loc:
            locality_options += '<option value="' + loc + '">' + loc + '</option>'

    html = '''<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>GymWeb Pro Portfolio - ''' + str(len(gyms)) + ''' Premium Gym Websites</title>
<meta name="description" content="Portfolio showcasing ''' + str(len(gyms)) + ''' premium gym websites across Delhi NCR">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet">
<style>
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

:root {
    --primary: #FF4500;
    --secondary: #FF6B00;
    --accent: #FFD700;
    --dark: #0a0a0a;
    --darker: #050505;
    --light: #ffffff;
    --gray: #888;
}

body {
    font-family: 'Inter', sans-serif;
    background: var(--darker);
    color: var(--light);
    min-height: 100vh;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
    width: 10px;
}

::-webkit-scrollbar-track {
    background: var(--dark);
}

::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, var(--primary), var(--secondary));
    border-radius: 5px;
}

/* Header */
.header {
    background: linear-gradient(135deg, var(--dark) 0%, #1a0a00 100%);
    padding: 60px 5%;
    text-align: center;
    position: relative;
    overflow: hidden;
    border-bottom: 1px solid rgba(255, 69, 0, 0.3);
}

.header::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 50% 50%, rgba(255, 69, 0, 0.1) 0%, transparent 70%);
}

.header-content {
    position: relative;
    z-index: 1;
}

.logo {
    font-family: 'Oswald', sans-serif;
    font-size: 3.5rem;
    font-weight: 700;
    background: linear-gradient(135deg, var(--primary), var(--accent));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 15px;
    text-transform: uppercase;
    letter-spacing: 3px;
}

.tagline {
    font-size: 1.2rem;
    color: var(--gray);
    margin-bottom: 30px;
}

.stats {
    display: flex;
    justify-content: center;
    gap: 60px;
    flex-wrap: wrap;
}

.stat {
    text-align: center;
}

.stat-number {
    font-family: 'Oswald', sans-serif;
    font-size: 3rem;
    font-weight: 700;
    color: var(--primary);
    display: block;
}

.stat-label {
    font-size: 0.9rem;
    color: var(--gray);
    text-transform: uppercase;
    letter-spacing: 2px;
}

/* Controls */
.controls {
    background: var(--dark);
    padding: 30px 5%;
    position: sticky;
    top: 0;
    z-index: 100;
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.search-box {
    flex: 1;
    min-width: 250px;
    max-width: 400px;
    position: relative;
}

.search-box input {
    width: 100%;
    padding: 15px 20px 15px 50px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 50px;
    color: var(--light);
    font-size: 1rem;
    transition: all 0.3s ease;
}

.search-box input:focus {
    outline: none;
    border-color: var(--primary);
    background: rgba(255, 255, 255, 0.1);
}

.search-box svg {
    position: absolute;
    left: 20px;
    top: 50%;
    transform: translateY(-50%);
    color: var(--gray);
}

.filter-select {
    padding: 15px 40px 15px 20px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 50px;
    color: var(--light);
    font-size: 1rem;
    cursor: pointer;
    appearance: none;
    background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1L6 6L11 1' stroke='%23888' stroke-width='2'/%3E%3C/svg%3E");
    background-repeat: no-repeat;
    background-position: right 20px center;
}

.filter-select:focus {
    outline: none;
    border-color: var(--primary);
}

.view-toggle {
    display: flex;
    gap: 10px;
}

.view-btn {
    padding: 12px 15px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 10px;
    color: var(--gray);
    cursor: pointer;
    transition: all 0.3s ease;
}

.view-btn.active, .view-btn:hover {
    background: var(--primary);
    border-color: var(--primary);
    color: var(--light);
}

.results-count {
    font-size: 0.9rem;
    color: var(--gray);
}

/* Grid */
.portfolio-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 25px;
    padding: 40px 5%;
    max-width: 1800px;
    margin: 0 auto;
}

.portfolio-grid.list-view {
    grid-template-columns: 1fr;
    max-width: 1000px;
}

.portfolio-grid.list-view .gym-card {
    display: grid;
    grid-template-columns: auto 1fr auto;
    align-items: center;
}

.portfolio-grid.list-view .card-header {
    width: 100px;
    height: 100%;
    border-radius: 15px 0 0 15px;
}

.portfolio-grid.list-view .card-body {
    padding: 20px 30px;
}

.portfolio-grid.list-view .card-link {
    position: relative;
    bottom: auto;
    left: auto;
    right: auto;
    padding: 15px 30px;
    border-radius: 0 15px 15px 0;
}

/* Card */
.gym-card {
    background: var(--dark);
    border-radius: 15px;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
    position: relative;
    border: 1px solid rgba(255, 255, 255, 0.05);
}

.gym-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 60px rgba(255, 69, 0, 0.2);
    border-color: rgba(255, 69, 0, 0.3);
}

.gym-card.hidden {
    display: none;
}

.card-header {
    padding: 30px;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
}

.card-number {
    font-family: 'Oswald', sans-serif;
    font-size: 2rem;
    font-weight: 700;
    opacity: 0.5;
}

.card-rating {
    background: rgba(0, 0, 0, 0.3);
    padding: 5px 12px;
    border-radius: 20px;
    font-size: 0.9rem;
    font-weight: 600;
}

.card-rating .star {
    color: var(--accent);
}

.card-body {
    padding: 25px 30px;
}

.card-body h3 {
    font-family: 'Oswald', sans-serif;
    font-size: 1.4rem;
    font-weight: 600;
    margin-bottom: 10px;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.card-body .location {
    display: flex;
    align-items: center;
    gap: 8px;
    color: var(--gray);
    font-size: 0.9rem;
    margin-bottom: 8px;
}

.card-body .location svg {
    flex-shrink: 0;
}

.card-body .reviews {
    font-size: 0.85rem;
    color: var(--gray);
}

.card-link {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    padding: 18px;
    background: linear-gradient(135deg, var(--primary), var(--secondary));
    color: var(--light);
    text-decoration: none;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    font-size: 0.85rem;
    transition: all 0.3s ease;
}

.card-link:hover {
    gap: 15px;
    background: linear-gradient(135deg, var(--secondary), var(--primary));
}

/* Footer */
.footer {
    background: var(--dark);
    padding: 40px 5%;
    text-align: center;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    margin-top: 60px;
}

.footer p {
    color: var(--gray);
    font-size: 0.9rem;
}

.footer .brand {
    color: var(--primary);
    font-weight: 600;
}

/* Loading Animation */
@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.gym-card {
    animation: fadeInUp 0.6s ease forwards;
}

/* Responsive */
@media (max-width: 768px) {
    .header {
        padding: 40px 5%;
    }

    .logo {
        font-size: 2.5rem;
    }

    .stats {
        gap: 30px;
    }

    .stat-number {
        font-size: 2rem;
    }

    .controls {
        flex-direction: column;
        align-items: stretch;
    }

    .search-box {
        max-width: 100%;
    }

    .portfolio-grid {
        grid-template-columns: 1fr;
        padding: 20px;
    }

    .portfolio-grid.list-view .gym-card {
        grid-template-columns: 1fr;
    }

    .portfolio-grid.list-view .card-header {
        width: 100%;
        border-radius: 15px 15px 0 0;
    }

    .portfolio-grid.list-view .card-link {
        border-radius: 0 0 15px 15px;
    }
}
</style>
</head>
<body>

<header class="header">
    <div class="header-content">
        <h1 class="logo">GymWeb Pro</h1>
        <p class="tagline">Premium Gym Website Portfolio</p>
        <div class="stats">
            <div class="stat">
                <span class="stat-number">''' + str(len(gyms)) + '''</span>
                <span class="stat-label">Websites</span>
            </div>
            <div class="stat">
                <span class="stat-number">''' + str(len(localities)) + '''</span>
                <span class="stat-label">Localities</span>
            </div>
            <div class="stat">
                <span class="stat-number">Delhi</span>
                <span class="stat-label">NCR Region</span>
            </div>
        </div>
    </div>
</header>

<div class="controls">
    <div class="search-box">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/>
        </svg>
        <input type="text" id="searchInput" placeholder="Search gyms by name...">
    </div>
    <select class="filter-select" id="localityFilter">
        ''' + locality_options + '''
    </select>
    <div class="view-toggle">
        <button class="view-btn active" id="gridView" title="Grid View">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
            </svg>
        </button>
        <button class="view-btn" id="listView" title="List View">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
                <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
                <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
            </svg>
        </button>
    </div>
    <span class="results-count"><span id="resultsCount">''' + str(len(gyms)) + '''</span> gyms found</span>
</div>

<div class="portfolio-grid" id="portfolioGrid">
''' + gym_cards + '''
</div>

<footer class="footer">
    <p>Generated on ''' + datetime.now().strftime('%B %d, %Y') + ''' by <span class="brand">GymWeb Pro</span></p>
</footer>

<script>
const searchInput = document.getElementById('searchInput');
const localityFilter = document.getElementById('localityFilter');
const portfolioGrid = document.getElementById('portfolioGrid');
const resultsCount = document.getElementById('resultsCount');
const gridView = document.getElementById('gridView');
const listView = document.getElementById('listView');
const cards = document.querySelectorAll('.gym-card');

function filterCards() {
    const searchTerm = searchInput.value.toLowerCase();
    const locality = localityFilter.value;
    let visibleCount = 0;

    cards.forEach(card => {
        const cardName = card.dataset.name;
        const cardLocality = card.dataset.locality;

        const matchesSearch = cardName.includes(searchTerm);
        const matchesLocality = locality === 'all' || cardLocality === locality;

        if (matchesSearch && matchesLocality) {
            card.classList.remove('hidden');
            visibleCount++;
        } else {
            card.classList.add('hidden');
        }
    });

    resultsCount.textContent = visibleCount;
}

searchInput.addEventListener('input', filterCards);
localityFilter.addEventListener('change', filterCards);

gridView.addEventListener('click', () => {
    portfolioGrid.classList.remove('list-view');
    gridView.classList.add('active');
    listView.classList.remove('active');
});

listView.addEventListener('click', () => {
    portfolioGrid.classList.add('list-view');
    listView.classList.add('active');
    gridView.classList.remove('active');
});

// Stagger animation
cards.forEach((card, index) => {
    card.style.animationDelay = (index * 0.03) + 's';
});
</script>

</body>
</html>'''

    # Write portfolio HTML
    portfolio_path = "portfolio.html"
    with open(portfolio_path, 'w', encoding='utf-8') as f:
        f.write(html)

    print("Portfolio generated successfully!")
    print("Output: " + portfolio_path)
    print("Total gyms: " + str(len(gyms)))
    print("Total localities: " + str(len(localities)))

if __name__ == "__main__":
    generate_portfolio()
