// Theme: light / dark, remembered in this browser
(function () {
    const root = document.documentElement;
    const button = document.getElementById('theme-toggle');
    const key = 'cask-vine-theme';
    function apply(theme) {
        root.classList.toggle('dark', theme === 'dark');
        root.classList.toggle('light', theme === 'light');
        button.textContent = theme === 'dark' ? '☀️' : '🌙';
        button.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
        button.setAttribute('aria-label', button.title);
    }
    let saved = null;
    try { saved = localStorage.getItem(key); } catch (e) {}
    apply(saved || 'dark');
    button.addEventListener('click', () => {
        const next = root.classList.contains('dark') ? 'light' : 'dark';
        apply(next);
        try { localStorage.setItem(key, next); } catch (e) {}
    });
})();

// --- CURATED 13-BOTTLE CATALOG ACROSS ALL WINE, SPIRITS, BEER & ZERO-PROOF CATEGORIES ---
const catalog = [
    {
        id: 1,
        producer: "Château Pavillon Noir",
        title: "Margaux Grand Vin Cabernet Sauvignon",
        category: "Red Wine",
        origin: "France",
        regionDetail: "Margaux, Bordeaux, France",
        vintage: "2019 Vintage",
        varietal: "82% Cabernet Sauvignon, 18% Merlot",
        abv: 14.5,
        size: "750ml",
        price: 145.00,
        rating: 4.9,
        reviews: 128,
        featuredRank: 13,
        accolade: "96 Pts — Wine Enthusiast Cellar Selection",
        image: "https://images.unsplash.com/photo-1584916201218-f4242ceb4809?auto=format&fit=crop&w=900&q=80",
        notes: ["Dark Cassis", "Cedarwood", "Velvet Tannin"],
        tags: ["Full-Bodied", "Aged in Oak", "Gift Box Included"],
        palate: { body: 92, sweetness: 15, oak: 85, acidity: 74 },
        serve: "16–18°C • Bordeaux Crystal Tulip",
        pairing: "Herb-crusted rack of lamb, dry-aged ribeye, aged Comté",
        cocktail: "Decant 45 minutes prior to serving to unlock graphite & violet aromatics.",
        description: "Estate-bottled Left Bank Bordeaux aged 18 months in 70% new French Allier oak barrels. Deep garnet core with layered blackcurrant, cigar box, and lingering mineral structure."
    },
    {
        id: 2,
        producer: "Cloudcrest Estate",
        title: "Wairau Valley Reserve Sauvignon Blanc",
        category: "White & Rosé",
        origin: "New Zealand",
        regionDetail: "Marlborough, New Zealand",
        vintage: "2024 Vintage",
        varietal: "100% Sauvignon Blanc",
        abv: 13.0,
        size: "750ml",
        price: 34.00,
        rating: 4.8,
        reviews: 94,
        featuredRank: 12,
        accolade: "93 Pts — Decanter World Wine Awards",
        image: "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?auto=format&fit=crop&w=900&q=80",
        notes: ["White Grapefruit", "Passionfruit", "Wet Slate"],
        tags: ["Crisp & Citrus", "Organic / Biodynamic"],
        palate: { body: 45, sweetness: 18, oak: 10, acidity: 94 },
        serve: "8–10°C • Chilled White Wine Glass",
        pairing: "Pacific oysters, goat cheese tart, grilled sea bass",
        cocktail: "Serve well-chilled directly from the ice bucket.",
        description: "Sustainably farmed single-vineyard Sauvignon Blanc fermented cool in stainless steel with 4 months on fine lees for vibrant citrus tension and flinty precision."
    },
    {
        id: 3,
        producer: "Domaines de Sainte-Victoire",
        title: "Côtes de Provence Cru Classé Rosé",
        category: "White & Rosé",
        origin: "France",
        regionDetail: "Provence, France",
        vintage: "2024 Vintage",
        varietal: "Grenache, Cinsault & Rolle",
        abv: 12.5,
        size: "750ml",
        price: 42.00,
        rating: 4.7,
        reviews: 76,
        featuredRank: 11,
        accolade: "Gold Medal — Concours Général Agricole",
        image: "https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?auto=format&fit=crop&w=900&q=80",
        notes: ["Wild Strawberry", "White Peach", "Sea Spray"],
        tags: ["Crisp & Citrus", "Organic / Biodynamic"],
        palate: { body: 40, sweetness: 12, oak: 5, acidity: 86 },
        serve: "7–9°C • Tulip Rosé Stemware",
        pairing: "Niçoise salad, grilled prawns, burrata & heirloom tomatoes",
        cocktail: "Pairs effortlessly as a sunset aperitif or chilled terrace pour.",
        description: "Pale salmon-hued organic rosé harvested at dawn from limestone slopes beneath Montagne Sainte-Victoire. Bone-dry with delicate crushed berry and saline minerality."
    },
    {
        id: 4,
        producer: "Maison Étoile d'Or",
        title: "Grand Cru Blanc de Blancs Brut Vintage",
        category: "Champagne & Sparkling",
        origin: "France",
        regionDetail: "Côte des Blancs, Champagne, France",
        vintage: "2016 Vintage",
        varietal: "100% Grand Cru Chardonnay",
        abv: 12.0,
        size: "750ml",
        price: 168.00,
        rating: 4.9,
        reviews: 112,
        featuredRank: 10,
        accolade: "97 Pts — Champagne & Sparkling Guide",
        image: "https://images.unsplash.com/photo-1594372365401-3b5ff14eaaed?auto=format&fit=crop&w=900&q=80",
        notes: ["Toasted Brioche", "Meyer Lemon", "Chalky Finesse"],
        tags: ["Crisp & Citrus", "Gift Box Included"],
        palate: { body: 58, sweetness: 16, oak: 25, acidity: 92 },
        serve: "8–10°C • White Wine Tulip Glass",
        pairing: "Oscietra caviar, butter-poached lobster, triple-cream brie",
        cocktail: "Basis for an elevated French 75 with London Dry Gin.",
        description: "Cellared on lees for 7 years in chalk crayères. Pinpoint effervescence carrying notes of roasted hazelnut, preserved lemon zest, and crisp orchard pear."
    },
    {
        id: 5,
        producer: "Glen Cairngorm Distillery",
        title: "Highland 18-Year Sherry Cask Single Malt",
        category: "Whiskey",
        origin: "Scotland",
        regionDetail: "Highlands, Scotland",
        vintage: "18 Year Old",
        varietal: "100% Malted Scottish Barley",
        abv: 43.0,
        size: "750ml",
        price: 189.00,
        rating: 4.9,
        reviews: 154,
        featuredRank: 9,
        accolade: "Double Gold — San Francisco World Spirits",
        image: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=900&q=80",
        notes: ["Heather Peat", "Fig & Sultana", "Dark Chocolate"],
        tags: ["Full-Bodied", "Smoky & Peated", "Aged in Oak", "Gift Box Included"],
        palate: { body: 88, sweetness: 52, oak: 90, acidity: 48 },
        serve: "Neat or 2 drops Highland spring water • Glencairn Glass",
        pairing: "75% single-origin dark chocolate, Stilton blue cheese",
        cocktail: "Best savored neat in a Glencairn nosing glass.",
        description: "Matured for eighteen winters in first-fill Spanish Oloroso sherry butts and American bourbon hogsheads. Rich mahogany spirit balancing gentle highland smoke with dried fruit."
    },
    {
        id: 6,
        producer: "Ironclad Reserve",
        title: "Kentucky Small Batch Cask Strength Bourbon",
        category: "Whiskey",
        origin: "USA",
        regionDetail: "Bardstown, Kentucky, USA",
        vintage: "Barrel Proof",
        varietal: "75% Corn, 13% Rye, 12% Malted Barley",
        abv: 57.5,
        size: "750ml",
        price: 84.00,
        rating: 4.8,
        reviews: 203,
        featuredRank: 8,
        accolade: "95 Pts — Whisky Advocate Top 20",
        image: "https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=900&q=80",
        notes: ["Burnt Caramel", "Charred Oak", "Baking Spice"],
        tags: ["Full-Bodied", "Aged in Oak"],
        palate: { body: 95, sweetness: 58, oak: 92, acidity: 68 },
        serve: "Neat or over a single hand-carved ice sphere",
        pairing: "Smoked brisket, pecan pie, charred maple bacon",
        cocktail: "Signature Smoked Oak Old Fashioned with demerara & bitters.",
        description: "Uncut, unfiltered single-barrel selection aged 9 years in #4 alligator-char white oak. Explosive viscosity with waves of toffee, toasted vanilla bean, and rye pepper."
    },
    {
        id: 7,
        producer: "Kew & Juniper Botanicals",
        title: "Artisanal London Dry Craft Gin",
        category: "Gin & Vodka",
        origin: "Scotland",
        regionDetail: "Edinburgh, United Kingdom",
        vintage: "Small Batch",
        varietal: "14 Foraged Botanicals & Tuscan Juniper",
        abv: 44.0,
        size: "750ml",
        price: 46.00,
        rating: 4.8,
        reviews: 88,
        featuredRank: 7,
        accolade: "Best London Dry — International Spirits Challenge",
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=80",
        notes: ["Pine Juniper", "Pink Grapefruit", "Coriander Seed"],
        tags: ["Crisp & Citrus", "Organic / Biodynamic"],
        palate: { body: 55, sweetness: 14, oak: 0, acidity: 82 },
        serve: "Chilled Martini or Copa Balloon Glass",
        pairing: "Smoked salmon blinis, green Castelvetrano olives",
        cocktail: "Dry Martini (5:1 with dry vermouth & lemon twist) or classic G&T.",
        description: "Copper-pot distilled with wild Macedonian juniper, fresh pink grapefruit peel, angelica root, and sea buckthorn for a crisp, aromatic backbone."
    },
    {
        id: 8,
        producer: "Boreal Crystal",
        title: "Small-Batch Winter Wheat Artisanal Vodka",
        category: "Gin & Vodka",
        origin: "France",
        regionDetail: "Cognac Region, France",
        vintage: "5x Distilled",
        varietal: "100% Single-Estate Winter Wheat",
        abv: 40.0,
        size: "1L",
        price: 44.00,
        rating: 4.7,
        reviews: 64,
        featuredRank: 6,
        accolade: "94 Pts — Ultimate Spirits Challenge",
        image: "https://images.unsplash.com/photo-1608885898957-a559228e8749?auto=format&fit=crop&w=900&q=80",
        notes: ["Silky Grain", "White Pepper", "Clean Mineral"],
        tags: ["Crisp & Citrus"],
        palate: { body: 42, sweetness: 22, oak: 0, acidity: 40 },
        serve: "Freezer-chilled (-10°C) neat or stirred",
        pairing: "Blinis with crème fraîche, chilled seafood tower",
        cocktail: "Espresso Martini or Vesper with Lillet Blanc.",
        description: "Distilled five times in copper column stills and blended with limestone-filtered spring water for an ultra-creamy mouthfeel and zero harshness."
    },
    {
        id: 9,
        producer: "Casa Los Altos",
        title: "Highlands Añejo 100% Blue Weber Tequila",
        category: "Tequila & Mezcal",
        origin: "Mexico",
        regionDetail: "Arandas, Jalisco Highlands, Mexico",
        vintage: "18-Month Aged",
        varietal: "100% Highland Blue Weber Agave",
        abv: 40.0,
        size: "750ml",
        price: 78.00,
        rating: 4.9,
        reviews: 141,
        featuredRank: 5,
        accolade: "Additive-Free Verified • Gold Medal",
        image: "https://images.unsplash.com/photo-1516535794938-6063878f08cc?auto=format&fit=crop&w=900&q=80",
        notes: ["Roasted Agave", "Butterscotch", "Cinnamon Bark"],
        tags: ["Full-Bodied", "Aged in Oak", "Gift Box Included"],
        palate: { body: 78, sweetness: 48, oak: 76, acidity: 55 },
        serve: "Neat in a Riedel Tequila flute at room temp",
        pairing: "Carne asada, dark mole, charred pineapple",
        cocktail: "Añejo Old Fashioned with agave nectar & mole bitters.",
        description: "Brick-oven roasted for 72 hours, tahona-crushed, and rested 18 months in ex-bourbon barrels. Additive-free expression balancing cooked honeyed agave with warm toasted oak."
    },
    {
        id: 10,
        producer: "St. Nicholas Abbey Reserve",
        title: "Barbados XO Single Estate Dark Rum",
        category: "Rum & Cognac",
        origin: "Barbados",
        regionDetail: "St. Peter, Barbados",
        vintage: "12 Year Solera",
        varietal: "Pot & Column Cane Juice / Molasses",
        abv: 42.0,
        size: "750ml",
        price: 72.00,
        rating: 4.8,
        reviews: 92,
        featuredRank: 4,
        accolade: "95 Pts — RumXP Tasting Panel",
        image: "https://images.unsplash.com/photo-1614313511387-1436a4480ebb?auto=format&fit=crop&w=900&q=80",
        notes: ["Toasted Coconut", "Molasses Toffee", "Dried Banana"],
        tags: ["Full-Bodied", "Aged in Oak"],
        palate: { body: 85, sweetness: 55, oak: 82, acidity: 45 },
        serve: "Neat in a snifter or over large clear ice",
        pairing: "Grilled jerk pork, caramelized plantains, dark truffles",
        cocktail: "Kingston Negroni or Rum Manhattan with sweet vermouth.",
        description: "Tropically aged for 12 years in Barbados without added sugar or caramel coloring. Rich notes of roasted cacao, vanilla pod, and charred ex-bourbon oak."
    },
    {
        id: 11,
        producer: "Foundry & Barrel Craft Co.",
        title: "Bourbon Barrel-Aged Imperial Stout 4-Pack",
        category: "Craft Beer & Cider",
        origin: "USA",
        regionDetail: "Portland, Oregon, USA",
        vintage: "2025 Release",
        varietal: "Roasted Chocolate & Maris Otter Malt",
        abv: 11.2,
        size: "4-Pack",
        price: 26.00,
        rating: 4.8,
        reviews: 119,
        featuredRank: 3,
        accolade: "98/100 — Craft Beer & Brewing Review",
        image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=900&q=80",
        notes: ["Espresso Roast", "Bourbon Vanilla", "Velvet Cacao"],
        tags: ["Full-Bodied", "Aged in Oak"],
        palate: { body: 96, sweetness: 62, oak: 78, acidity: 38 },
        serve: "11–13°C • Snifter or Teku Glass (4 x 355ml Cans)",
        pairing: "Braised beef cheeks, salted caramel brownie, aged gouda",
        cocktail: "Pour slowly into a tulip glass to build a dense mocha crema.",
        description: "Imperial stout conditioned for 10 months in freshly emptied Kentucky bourbon barrels with Madagascar vanilla beans and single-origin espresso."
    },
    {
        id: 12,
        producer: "Villa Tramonto",
        title: "Sicilian Blood Orange Botanical Aperitivo",
        category: "Liqueurs & Aperitifs",
        origin: "Italy",
        regionDetail: "Piedmont, Italy",
        vintage: "Artisanal Batch",
        varietal: "Sanguinello Blood Orange, Gentian & Rhubarb",
        abv: 11.0,
        size: "750ml",
        price: 32.00,
        rating: 4.7,
        reviews: 81,
        featuredRank: 2,
        accolade: "Bartender's Choice Gold — Milan Aperitivo Awards",
        image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=900&q=80",
        notes: ["Blood Orange", "Bitter Gentian", "Alpine Herbs"],
        tags: ["Crisp & Citrus", "Organic / Biodynamic"],
        palate: { body: 50, sweetness: 56, oak: 0, acidity: 78 },
        serve: "Over ice with Champagne & sparkling water",
        pairing: "Prosciutto di Parma, marinated olives, focaccia",
        cocktail: "2 parts Aperitivo, 3 parts Brut Champagne, 1 part soda.",
        description: "Infused with sun-ripened Sicilian blood oranges, alpine gentian root, and cinchona bark. Vibrant ruby hue with an invigorating bitter-sweet citrus finish."
    },
    {
        id: 13,
        producer: "Aether Botanicals",
        title: "Yuzu, Hinoki & Sea Salt Zero-Proof Spirit",
        category: "Non-Alcoholic & Mixers",
        origin: "Japan",
        regionDetail: "Kyoto & Oregon Botanical Blend",
        vintage: "0.0% ABV",
        varietal: "Steam-Distilled Japanese Yuzu, Hinoki & Ginger",
        abv: 0.0,
        size: "750ml",
        price: 36.00,
        rating: 4.8,
        reviews: 105,
        featuredRank: 1,
        accolade: "Best Non-Alcoholic Spirit — Mindful Drinking Awards",
        image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
        notes: ["Japanese Yuzu", "Hinoki Cypress", "Sichuan Pepper"],
        tags: ["Crisp & Citrus", "Organic / Biodynamic"],
        palate: { body: 44, sweetness: 10, oak: 15, acidity: 88 },
        serve: "Highball glass with artisan tonic & rosemary sprig",
        pairing: "Hamachi crudo, tempura vegetables, Thai green curry",
        cocktail: "50ml Aether Zero-Proof + 120ml Indian Tonic + grapefruit twist.",
        description: "Complex copper-hydrosol distillate crafted for mindful evening rituals. Zero sugar, zero alcohol, delivering bright yuzu zest, aromatic cypress wood, and a warm peppery finish."
    }
];

// --- APPLICATION STATE ---
let wishlistIds = new Set([1, 5]);
let cart = new Map(); // id -> quantity
let activeAbv = 'all';
let activeSizes = new Set();
let activeTags = new Set();
let currentTab = 'catalog'; // 'catalog' | 'wishlist'
let currentViewMode = 'grid'; // 'grid' | 'matrix'
let activeModalBottleId = null;
let fulfillmentMethod = 'delivery';
let sidebarCollapsed = false;

// Seed 2 bottles in cart so user sees live badge & case discount progress immediately
cart.set(1, 1);
cart.set(4, 1);

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    updateWishlistBadge();
    updateCartUI();
    applyFilters();
});

function dismissAgeGate() {
    const gate = document.getElementById('age-gate-modal');
    gate.classList.add('opacity-0', 'transition-opacity', 'duration-300');
    setTimeout(() => gate.classList.add('hidden'), 300);
}

// --- SIDEBAR CONTROLS ---
function toggleMobileSidebar(open) {
    const sidebar = document.getElementById('sidebar');
    const backdrop = document.getElementById('sidebar-backdrop');
    if (open) {
        sidebar.classList.remove('-translate-x-full');
        backdrop.classList.remove('hidden');
    } else {
        sidebar.classList.add('-translate-x-full');
        backdrop.classList.add('hidden');
    }
}

function toggleDesktopSidebarCollapse() {
    sidebarCollapsed = !sidebarCollapsed;
    const sidebar = document.getElementById('sidebar');
    const labels = document.querySelectorAll('.sidebar-label');
    const btn = document.getElementById('desktop-collapse-btn');

    if (sidebarCollapsed) {
        sidebar.classList.remove('w-[290px]');
        sidebar.classList.add('w-[76px]');
        labels.forEach(el => el.classList.add('hidden'));
        btn.innerHTML = `<i data-lucide="panel-left-open" class="w-4 h-4"></i>`;
        btn.title = "Expand Sidebar";
    } else {
        sidebar.classList.remove('w-[76px]');
        sidebar.classList.add('w-[290px]');
        labels.forEach(el => el.classList.remove('hidden'));
        btn.innerHTML = `<i data-lucide="panel-left-close" class="w-4 h-4"></i>`;
        btn.title = "Collapse Sidebar";
    }
    lucide.createIcons();
}

function switchMainTab(tab) {
    currentTab = tab;
    toggleMobileSidebar(false);

    document.querySelectorAll('.nav-item').forEach(btn => {
        btn.classList.remove('bg-cabernet-900/70', 'border', 'border-cabernet-600/50', 'text-parchment-100');
        btn.classList.add('text-parchment-300', 'hover:bg-obsidian-800', 'hover:text-white');
    });
    const activeNav = document.getElementById(`nav-${tab}`);
    if (activeNav) {
        activeNav.classList.add('bg-cabernet-900/70', 'border', 'border-cabernet-600/50', 'text-parchment-100');
        activeNav.classList.remove('text-parchment-300', 'hover:bg-obsidian-800');
    }

    if (tab === 'wishlist') {
        document.getElementById('main-heading').textContent = 'Saved Cellar & Wishlist';
        document.getElementById('main-subheading').textContent = 'Private allocations and bottles bookmarked for your collection.';
    } else {
        document.getElementById('main-heading').textContent = 'Curated Cellar & Spirits';
        document.getElementById('main-subheading').textContent = 'Sommelier-vetted allocations, small-batch distillations, and cellar-aged releases.';
    }
    applyFilters();
}

function setViewMode(mode) {
    currentViewMode = mode;
    const gridBtn = document.getElementById('btn-view-grid');
    const matrixBtn = document.getElementById('btn-view-matrix');
    const gridView = document.getElementById('product-grid');
    const matrixView = document.getElementById('tasting-matrix-view');

    if (mode === 'matrix') {
        matrixBtn.classList.add('bg-gold-500', 'text-obsidian-950', 'shadow-xs');
        matrixBtn.classList.remove('text-parchment-300');
        gridBtn.classList.remove('bg-gold-500', 'text-obsidian-950', 'shadow-xs');
        gridBtn.classList.add('text-parchment-300');

        gridView.classList.add('hidden');
        matrixView.classList.remove('hidden');
    } else {
        gridBtn.classList.add('bg-gold-500', 'text-obsidian-950', 'shadow-xs');
        gridBtn.classList.remove('text-parchment-300');
        matrixBtn.classList.remove('bg-gold-500', 'text-obsidian-950', 'shadow-xs');
        matrixBtn.classList.add('text-parchment-300');

        matrixView.classList.add('hidden');
        gridView.classList.remove('hidden');
    }
    applyFilters();
}

// --- FILTER SYNC & MULTI-FACET ENGINE ---
function quickSelectCategory(cat) {
    document.getElementById('filter-category').value = cat;
    updateQuickCategoryPills(cat);
    applyFilters();
}

function syncCategorySelect(cat) {
    updateQuickCategoryPills(cat);
    applyFilters();
}

function updateQuickCategoryPills(activeCat) {
    document.querySelectorAll('.quick-cat-pill').forEach(pill => {
        if (pill.dataset.cat === activeCat) {
            pill.classList.remove('bg-obsidian-800', 'border', 'border-obsidian-600', 'text-parchment-200', 'font-medium');
            pill.classList.add('bg-gold-500', 'text-obsidian-950', 'font-semibold');
        } else {
            pill.classList.add('bg-obsidian-800', 'border', 'border-obsidian-600', 'text-parchment-200', 'font-medium');
            pill.classList.remove('bg-gold-500', 'text-obsidian-950', 'font-semibold');
        }
    });
}

function handlePriceSlider(val) {
    const num = parseInt(val, 10);
    const label = document.getElementById('price-slider-label');
    const maxInput = document.getElementById('filter-max-price');
    if (num >= 350) {
        label.textContent = 'Any Price';
        maxInput.value = '';
    } else {
        label.textContent = `Up to $${num}`;
        maxInput.value = localAmount(num);
    }
    applyFilters();
}

function handleMaxPriceInput(val) {
    const num = Math.round(parseFloat(val) / activeRate());
    const slider = document.getElementById('filter-price-slider');
    const label = document.getElementById('price-slider-label');
    if (!num || num >= 350) {
        slider.value = 350;
        label.textContent = 'Any Price';
    } else {
        slider.value = Math.max(15, num);
        label.textContent = `Up to $${num}`;
    }
    applyFilters();
}

function setAbvFilter(tier, btn) {
    activeAbv = tier;
    document.querySelectorAll('.abv-btn').forEach(b => {
        b.classList.remove('border-gold-400', 'bg-gold-500/20', 'text-gold-300', 'font-semibold');
        b.classList.add('border-obsidian-600', 'bg-obsidian-800', 'text-parchment-300');
    });
    btn.classList.add('border-gold-400', 'bg-gold-500/20', 'text-gold-300', 'font-semibold');
    btn.classList.remove('border-obsidian-600', 'bg-obsidian-800', 'text-parchment-300');
    applyFilters();
}

function toggleSizePill(btn, size) {
    if (activeSizes.has(size)) {
        activeSizes.delete(size);
        btn.classList.remove('border-gold-400', 'bg-gold-500/20', 'text-gold-300', 'font-semibold');
        btn.classList.add('border-obsidian-600', 'bg-obsidian-800', 'text-parchment-300');
    } else {
        activeSizes.add(size);
        btn.classList.add('border-gold-400', 'bg-gold-500/20', 'text-gold-300', 'font-semibold');
        btn.classList.remove('border-obsidian-600', 'bg-obsidian-800', 'text-parchment-300');
    }
    applyFilters();
}

function toggleTagPill(btn, tag) {
    if (activeTags.has(tag)) {
        activeTags.delete(tag);
        btn.classList.remove('border-gold-400', 'bg-gold-500/20', 'text-gold-300', 'font-semibold');
        btn.classList.add('border-obsidian-600', 'bg-obsidian-800', 'text-parchment-300');
    } else {
        activeTags.add(tag);
        btn.classList.add('border-gold-400', 'bg-gold-500/20', 'text-gold-300', 'font-semibold');
        btn.classList.remove('border-obsidian-600', 'bg-obsidian-800', 'text-parchment-300');
    }
    applyFilters();
}

function resetAllFilters() {
    document.getElementById('search-input').value = '';
    document.getElementById('filter-category').value = 'all';
    updateQuickCategoryPills('all');
    document.getElementById('filter-price-slider').value = 350;
    document.getElementById('price-slider-label').textContent = 'Any Price';
    document.getElementById('filter-min-price').value = '';
    document.getElementById('filter-max-price').value = '';
    document.getElementById('filter-origin').value = 'all';

    activeAbv = 'all';
    document.querySelectorAll('.abv-btn').forEach((b, idx) => {
        if (idx === 0) {
            b.classList.add('border-gold-400', 'bg-gold-500/20', 'text-gold-300', 'font-semibold');
            b.classList.remove('border-obsidian-600', 'bg-obsidian-800', 'text-parchment-300');
        } else {
            b.classList.remove('border-gold-400', 'bg-gold-500/20', 'text-gold-300', 'font-semibold');
            b.classList.add('border-obsidian-600', 'bg-obsidian-800', 'text-parchment-300');
        }
    });

    activeSizes.clear();
    document.querySelectorAll('.size-pill').forEach(b => {
        b.classList.remove('border-gold-400', 'bg-gold-500/20', 'text-gold-300', 'font-semibold');
        b.classList.add('border-obsidian-600', 'bg-obsidian-800', 'text-parchment-300');
    });

    activeTags.clear();
    document.querySelectorAll('.tag-pill').forEach(b => {
        b.classList.remove('border-gold-400', 'bg-gold-500/20', 'text-gold-300', 'font-semibold');
        b.classList.add('border-obsidian-600', 'bg-obsidian-800', 'text-parchment-300');
    });

    switchMainTab('catalog');
    showToast('All cellar filters reset');
}

function applyFilters() {
    const query = document.getElementById('search-input').value.trim().toLowerCase();
    const cat = document.getElementById('filter-category').value;
    const minPrice = usdFromInput('filter-min-price') || 0;
    const maxPrice = usdFromInput('filter-max-price') || Infinity;
    const origin = document.getElementById('filter-origin').value;
    const sortBy = document.getElementById('sort-select').value;

    let filtered = catalog.filter(item => {
        if (currentTab === 'wishlist' && !wishlistIds.has(item.id)) return false;
        if (cat !== 'all' && item.category !== cat) return false;
        if (item.price < minPrice || item.price > maxPrice) return false;
        if (origin !== 'all' && item.origin !== origin) return false;

        // ABV tier check
        if (activeAbv === 'zero' && item.abv !== 0) return false;
        if (activeAbv === 'low' && (item.abv < 4 || item.abv > 15)) return false;
        if (activeAbv === 'spirits' && (item.abv < 35 || item.abv > 45)) return false;
        if (activeAbv === 'cask' && item.abv < 46) return false;

        // Bottle Size filter (OR logic if multiple selected)
        if (activeSizes.size > 0 && !activeSizes.has(item.size)) return false;

        // Tasting tags filter (AND logic)
        for (let t of activeTags) {
            if (!item.tags.includes(t)) return false;
        }

        // Keyword search
        if (query) {
            const haystack = `${item.producer} ${item.title} ${item.category} ${item.regionDetail} ${item.varietal} ${item.notes.join(' ')} ${item.tags.join(' ')} ${item.description}`.toLowerCase();
            if (!haystack.includes(query)) return false;
        }

        return true;
    });

    // Sort
    filtered.sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating-desc') return b.rating - a.rating || b.reviews - a.reviews;
        if (sortBy === 'abv-desc') return b.abv - a.abv;
        return b.featuredRank - a.featuredRank;
    });

    renderActiveChips(cat, minPrice, maxPrice, origin);
    renderCatalog(filtered);
}

function renderActiveChips(cat, minPrice, maxPrice, origin) {
    const container = document.getElementById('active-filter-chips');
    const chips = [];
    if (cat !== 'all') chips.push(cat);
    if (minPrice > 0) chips.push(`Min $${Math.round(minPrice * 100) / 100}`);
    if (maxPrice < Infinity) chips.push(`Max $${Math.round(maxPrice * 100) / 100}`);
    if (origin !== 'all') chips.push(`Origin: ${origin}`);
    if (activeAbv !== 'all') chips.push(`ABV: ${activeAbv.toUpperCase()}`);
    activeSizes.forEach(s => chips.push(s));
    activeTags.forEach(t => chips.push(t));

    if (chips.length === 0) {
        container.innerHTML = '';
        return;
    }

    container.innerHTML = chips.map(c => `
        <span class="px-3 py-1 rounded-full bg-obsidian-800 border border-gold-400/30 text-gold-300 text-xs font-medium">${c}</span>
    `).join('') + `
        <button onclick="resetAllFilters()" class="text-xs text-parchment-400 hover:text-gold-400 underline ml-1">Clear all</button>
    `;
}

// --- RENDER CATALOG GRID & TASTING MATRIX ---
function formatMoney(num) {
    return '$' + num.toFixed(2);
}

function renderCatalog(list) {
    const grid = document.getElementById('product-grid');
    const matrixBody = document.getElementById('tasting-matrix-body');
    const emptyState = document.getElementById('empty-state');

    document.getElementById('live-bottle-count').textContent = `${list.length} Bottle${list.length === 1 ? '' : 's'}`;
    document.getElementById('badge-catalog-count').textContent = catalog.length;

    if (list.length === 0) {
        grid.innerHTML = '';
        matrixBody.innerHTML = '';
        emptyState.classList.remove('hidden');
        return;
    }

    emptyState.classList.add('hidden');

    // 1. Render Cellar Grid Cards
    grid.innerHTML = list.map(b => {
        const isSaved = wishlistIds.has(b.id);
        const qtyInCart = cart.get(b.id) || 0;
        const casePrice = (b.price * 0.90).toFixed(2);

        return `
            <article class="group bg-obsidian-800 border border-obsidian-700 hover:border-gold-400/50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col">
                <!-- Bottle Image Header -->
                <div class="relative h-60 bg-obsidian-950 overflow-hidden cursor-pointer" onclick="openBottleModal(${b.id})">
                    <img src="${b.image}" alt="${b.title}" loading="lazy" onerror="this.src='https://placehold.co/600x600/181416/D4A359?text=${encodeURIComponent(b.title)}'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500">
                    <div class="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/20 to-black/30"></div>

                    <!-- Top Left Badges -->
                    <div class="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
                        <span class="px-2.5 py-1 rounded-full bg-gold-500 text-obsidian-950 font-bold text-[11px] shadow">
                            ${b.vintage}
                        </span>
                        <span class="px-2.5 py-1 rounded-full bg-obsidian-950/85 backdrop-blur-xs border border-white/10 text-parchment-200 font-medium text-[11px]">
                            ${b.origin}
                        </span>
                    </div>

                    <!-- Top Right Wishlist Button -->
                    <button onclick="event.stopPropagation(); toggleWishlist(${b.id})" aria-label="Save to Wishlist" class="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-obsidian-950/80 hover:bg-obsidian-900 border border-white/15 flex items-center justify-center transition-transform active:scale-90">
                        <i data-lucide="heart" class="w-4 h-4 ${isSaved ? 'fill-cabernet-500 text-cabernet-500' : 'text-parchment-200'}"></i>
                    </button>

                    <!-- Bottom Overlay Category & Rating -->
                    <div class="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-xs">
                        <span class="px-2.5 py-0.5 rounded-md bg-cabernet-900/90 border border-cabernet-600/60 text-parchment-100 font-medium">
                            ${b.category}
                        </span>
                        <span class="flex items-center gap-1 bg-obsidian-950/80 px-2 py-0.5 rounded-md text-gold-400 font-semibold">
                            <i data-lucide="star" class="w-3.5 h-3.5 fill-gold-400 text-gold-400"></i>
                            ${b.rating} <span class="text-parchment-400 font-normal">(${b.reviews})</span>
                        </span>
                    </div>
                </div>

                <!-- Bottle Details Body -->
                <div class="p-5 flex-1 flex flex-col justify-between">
                    <div>
                        <div class="flex items-center justify-between text-[11px] text-gold-400 font-semibold uppercase tracking-wider">
                            <span class="truncate">${b.producer}</span>
                            <span class="text-parchment-400 font-mono shrink-0 ml-2">${b.size} • ${b.abv.toFixed(1)}% ABV</span>
                        </div>
                        <h3 onclick="openBottleModal(${b.id})" class="font-serif font-bold text-xl text-parchment-100 group-hover:text-gold-300 transition-colors cursor-pointer mt-1 leading-snug">
                            ${b.title}
                        </h3>

                        <!-- 3 Flavor Note Pills -->
                        <div class="flex flex-wrap gap-1.5 mt-3">
                            ${b.notes.map(note => `
                                <span class="text-[11px] px-2.5 py-1 rounded-lg bg-obsidian-900 border border-obsidian-700 text-parchment-200">
                                    ${note}
                                </span>
                            `).join('')}
                        </div>
                    </div>

                    <!-- Card Footer: Pricing + Quantity / Add to Crate -->
                    <div class="mt-5 pt-4 border-t border-obsidian-700/80 flex items-center justify-between gap-2">
                        <div>
                            <span class="font-serif font-bold text-2xl text-parchment-100 block leading-none">${formatMoney(b.price)}</span>
                            <span class="text-[11px] text-emerald-400 mt-1 block">$${casePrice} ea. in 6+ case</span>
                        </div>

                        ${qtyInCart === 0 ? `
                            <button onclick="updateCartQty(${b.id}, 1)" class="px-4 py-2.5 rounded-xl bg-gradient-to-r from-gold-500 to-gold-400 hover:from-gold-400 hover:to-gold-300 text-obsidian-950 font-bold text-xs shadow transition-all flex items-center gap-1.5 cursor-pointer">
                                <i data-lucide="plus" class="w-3.5 h-3.5 stroke-[2.5]"></i>
                                <span>Add to Crate</span>
                            </button>
                        ` : `
                            <div class="inline-flex items-center bg-obsidian-900 border border-gold-400/50 rounded-xl p-1">
                                <button onclick="updateCartQty(${b.id}, -1)" class="w-7 h-7 rounded-lg hover:bg-obsidian-800 text-gold-400 font-bold flex items-center justify-center">−</button>
                                <span class="px-2.5 text-xs font-bold text-parchment-100">${qtyInCart}</span>
                                <button onclick="updateCartQty(${b.id}, 1)" class="w-7 h-7 rounded-lg hover:bg-obsidian-800 text-gold-400 font-bold flex items-center justify-center">+</button>
                            </div>
                        `}
                    </div>
                </div>
            </article>
        `;
    }).join('');

    // 2. Render Tasting Matrix / Pairing Table Rows
    matrixBody.innerHTML = list.map(b => `
        <tr class="hover:bg-obsidian-850/90 transition-colors">
            <td class="py-3.5 px-4">
                <div class="flex items-center gap-3 cursor-pointer" onclick="openBottleModal(${b.id})">
                    <img src="${b.image}" alt="${b.title}" onerror="this.src='https://placehold.co/100x100/181416/D4A359?text=Bottle'" class="w-11 h-11 rounded-xl object-cover border border-obsidian-600 shrink-0">
                    <div>
                        <span class="text-[10px] uppercase tracking-wider text-gold-400 font-semibold block">${b.producer}</span>
                        <span class="font-serif font-bold text-base text-parchment-100 hover:text-gold-300">${b.title}</span>
                    </div>
                </div>
            </td>
            <td class="py-3.5 px-4 text-parchment-300 text-xs">${b.regionDetail}</td>
            <td class="py-3.5 px-4 text-parchment-200 text-xs">${b.varietal}</td>
            <td class="py-3.5 px-4 font-mono text-xs text-gold-300 whitespace-nowrap">${b.abv.toFixed(1)}% • ${b.size}</td>
            <td class="py-3.5 px-4 text-xs text-parchment-200">${b.notes.join(' • ')}</td>
            <td class="py-3.5 px-4 text-xs text-parchment-300 max-w-[200px]">${b.pairing}</td>
            <td class="py-3.5 px-4 text-right whitespace-nowrap">
                <div class="flex items-center justify-end gap-2.5">
                    <span class="font-serif font-bold text-lg text-gold-400">${formatMoney(b.price)}</span>
                    <button onclick="updateCartQty(${b.id}, 1)" class="px-3 py-1.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-obsidian-950 font-bold text-xs">
                        + Crate
                    </button>
                </div>
            </td>
        </tr>
    `).join('');

    lucide.createIcons();
}

// --- WISHLIST LOGIC ---
function toggleWishlist(id) {
    const item = catalog.find(b => b.id === id);
    if (!item) return;

    if (wishlistIds.has(id)) {
        wishlistIds.delete(id);
        showToast(`Removed "${item.title}" from Saved Cellar`);
    } else {
        wishlistIds.add(id);
        showToast(`Saved "${item.title}" to your wishlist`);
    }
    updateWishlistBadge();
    applyFilters();

    if (activeModalBottleId === id) {
        updateModalWishlistBtn(id);
    }
}

function updateWishlistBadge() {
    document.getElementById('badge-wishlist-count').textContent = wishlistIds.size;
}

function toggleWishlistFromModal() {
    if (activeModalBottleId !== null) {
        toggleWishlist(activeModalBottleId);
    }
}

function updateModalWishlistBtn(id) {
    const btn = document.getElementById('modal-wishlist-btn');
    const isSaved = wishlistIds.has(id);
    btn.innerHTML = `<i data-lucide="heart" class="w-5 h-5 ${isSaved ? 'fill-cabernet-500 text-cabernet-500' : 'text-parchment-100'}"></i>`;
    lucide.createIcons();
}

// --- BOTTLE DETAIL MODAL ---
function openBottleModal(id) {
    const b = catalog.find(item => item.id === id);
    if (!b) return;
    activeModalBottleId = id;

    document.getElementById('modal-bottle-img').src = b.image;
    document.getElementById('modal-vintage-badge').textContent = b.vintage;
    document.getElementById('modal-cat-badge').textContent = b.category;
    document.getElementById('modal-accolade').textContent = b.accolade;
    document.getElementById('modal-producer').textContent = b.producer;
    document.getElementById('modal-title').textContent = b.title;
    document.getElementById('modal-origin-line').textContent = `${b.regionDetail} • ${b.size} • ${b.abv.toFixed(1)}% ABV`;
    document.getElementById('modal-description').textContent = b.description;

    // Flavor Palate Bars
    document.getElementById('bar-body').style.width = `${b.palate.body}%`;
    document.getElementById('bar-body-val').textContent = `${b.palate.body}%`;
    document.getElementById('bar-sweet').style.width = `${b.palate.sweetness}%`;
    document.getElementById('bar-sweet-val').textContent = `${b.palate.sweetness}%`;
    document.getElementById('bar-oak').style.width = `${b.palate.oak}%`;
    document.getElementById('bar-oak-val').textContent = `${b.palate.oak}%`;
    document.getElementById('bar-acid').style.width = `${b.palate.acidity}%`;
    document.getElementById('bar-acid-val').textContent = `${b.palate.acidity}%`;

    document.getElementById('modal-serve').textContent = b.serve;
    document.getElementById('modal-pairing').textContent = b.pairing;
    document.getElementById('modal-cocktail').textContent = b.cocktail;
    document.getElementById('modal-price').textContent = formatMoney(b.price);

    updateModalWishlistBtn(id);

    document.getElementById('bottle-modal').classList.remove('hidden');
    document.body.classList.add('overflow-hidden');
    lucide.createIcons();
}

function closeBottleModal() {
    document.getElementById('bottle-modal').classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
    activeModalBottleId = null;
}

function addCurrentModalToCart() {
    if (activeModalBottleId !== null) {
        updateCartQty(activeModalBottleId, 1);
        closeBottleModal();
        openCartDrawer();
    }
}

// --- SHOPPING CRATE / CART LOGIC ---
function openCartDrawer() {
    toggleMobileSidebar(false);
    document.getElementById('cart-backdrop').classList.remove('hidden');
    document.getElementById('cart-drawer').classList.remove('translate-x-full');
    updateCartUI();
}

function closeCartDrawer() {
    document.getElementById('cart-backdrop').classList.add('hidden');
    document.getElementById('cart-drawer').classList.add('translate-x-full');
}

function updateCartQty(id, delta) {
    const item = catalog.find(b => b.id === id);
    if (!item) return;

    const current = cart.get(id) || 0;
    const next = current + delta;

    if (next <= 0) {
        cart.delete(id);
        showToast(`Removed "${item.title}" from crate`);
    } else {
        cart.set(id, next);
        if (delta > 0) {
            showToast(`Added "${item.title}" to your crate`);
        }
    }

    updateCartUI();
    applyFilters();
}

function setFulfillment(method, btn) {
    fulfillmentMethod = method;
    document.querySelectorAll('.fulfill-btn').forEach(b => {
        b.classList.remove('bg-obsidian-800', 'text-gold-400', 'font-semibold');
        b.classList.add('text-parchment-400');
    });
    btn.classList.add('bg-obsidian-800', 'text-gold-400', 'font-semibold');
    btn.classList.remove('text-parchment-400');
    updateCartUI();
}

function toggleGiftNoteInput() {
    const checked = document.getElementById('cart-gift-toggle').checked;
    const input = document.getElementById('cart-gift-message');
    if (checked) {
        input.classList.remove('hidden');
    } else {
        input.classList.add('hidden');
    }
    updateCartUI();
}

function updateCartUI() {
    let totalBottles = 0;
    let subtotal = 0;

    cart.forEach((qty, id) => {
        const item = catalog.find(b => b.id === id);
        if (item) {
            totalBottles += qty;
            subtotal += item.price * qty;
        }
    });

    // Update Badges
    document.getElementById('badge-cart-count').textContent = totalBottles;
    document.getElementById('header-cart-badge').textContent = totalBottles;
    document.getElementById('drawer-bottle-total').textContent = `${totalBottles} Bottle${totalBottles === 1 ? '' : 's'}`;

    // Update Case Discount Progress
    const remainingForCase = Math.max(0, 6 - totalBottles);
    const casePillText = document.getElementById('case-progress-text');
    const drawerBannerMsg = document.getElementById('drawer-discount-msg');

    if (totalBottles >= 6) {
        casePillText.innerHTML = `<strong class="text-emerald-400">10% Mixed Case Discount Unlocked!</strong> (${totalBottles} bottles in crate)`;
        drawerBannerMsg.innerHTML = `<span class="text-emerald-400 font-semibold">10% Mixed Case Discount Active!</span>`;
    } else {
        casePillText.innerHTML = `Add <strong class="text-gold-400">${remainingForCase} more bottle${remainingForCase === 1 ? '' : 's'}</strong> to unlock <strong class="text-gold-400">10% Case Discount</strong>`;
        drawerBannerMsg.textContent = `Add ${remainingForCase} more bottle${remainingForCase === 1 ? '' : 's'} for 10% Case Savings`;
    }

    // Render Cart Items List
    const listContainer = document.getElementById('cart-items-list');
    if (cart.size === 0) {
        listContainer.innerHTML = `
            <div class="py-12 text-center text-parchment-400">
                <i data-lucide="wine" class="w-10 h-10 mx-auto mb-3 text-obsidian-600"></i>
                <p class="font-serif text-xl text-parchment-200">Your cellar crate is empty</p>
                <p class="text-xs mt-1">Explore fine wines, single malts, and craft spirits to start your order.</p>
            </div>
        `;
    } else {
        const itemsHtml = [];
        cart.forEach((qty, id) => {
            const b = catalog.find(item => item.id === id);
            if (!b) return;
            itemsHtml.push(`
                <div class="flex items-center gap-3 bg-obsidian-900 border border-obsidian-700/80 rounded-2xl p-3">
                    <img src="${b.image}" alt="${b.title}" onerror="this.src='https://placehold.co/100x100/181416/D4A359?text=Bottle'" class="w-14 h-16 rounded-xl object-cover shrink-0">
                    <div class="flex-1 min-w-0">
                        <span class="text-[10px] text-gold-400 uppercase font-semibold block truncate">${b.producer}</span>
                        <h4 class="font-serif font-bold text-base text-parchment-100 truncate">${b.title}</h4>
                        <span class="text-xs text-parchment-400">${formatMoney(b.price)} • ${b.size}</span>
                    </div>
                    <div class="flex flex-col items-end gap-1.5">
                        <span class="font-bold text-sm text-parchment-100">${formatMoney(b.price * qty)}</span>
                        <div class="inline-flex items-center bg-obsidian-950 border border-obsidian-700 rounded-lg">
                            <button onclick="updateCartQty(${b.id}, -1)" class="px-2 py-0.5 text-gold-400 hover:bg-obsidian-800 text-xs font-bold">−</button>
                            <span class="px-2 text-xs font-semibold">${qty}</span>
                            <button onclick="updateCartQty(${b.id}, 1)" class="px-2 py-0.5 text-gold-400 hover:bg-obsidian-800 text-xs font-bold">+</button>
                        </div>
                    </div>
                </div>
            `);
        });
        listContainer.innerHTML = itemsHtml.join('');
    }

    // Totals Calculation
    const discount = totalBottles >= 6 ? subtotal * 0.10 : 0;
    const giftFee = document.getElementById('cart-gift-toggle').checked && totalBottles > 0 ? 12.00 : 0;
    const shipping = totalBottles === 0 ? 0 : (fulfillmentMethod === 'pickup' ? 0 : 15.00);
    const grandTotal = Math.max(0, subtotal - discount + giftFee + shipping);

    document.getElementById('cart-subtotal').textContent = formatMoney(subtotal);
    const discountRow = document.getElementById('cart-discount-row');
    if (discount > 0) {
        discountRow.classList.remove('hidden');
        document.getElementById('cart-discount-amount').textContent = `-${formatMoney(discount)}`;
    } else {
        discountRow.classList.add('hidden');
    }

    document.getElementById('cart-shipping').textContent = shipping === 0 ? 'Complimentary' : formatMoney(shipping);
    document.getElementById('cart-grand-total').textContent = formatMoney(grandTotal);

    lucide.createIcons();
}

function handleSimulatedCheckout() {
    if (cart.size === 0) {
        showToast('Add at least one bottle to your crate before checking out.');
        return;
    }
    const orderRef = 'CV-' + Math.floor(100000 + Math.random() * 900000);
    cart.clear();
    document.getElementById('cart-gift-toggle').checked = false;
    document.getElementById('cart-gift-message').classList.add('hidden');
    updateCartUI();
    applyFilters();
    closeCartDrawer();
    showToast(`Order ${orderRef} confirmed! ID verification scheduled at delivery.`);
}

// --- SOMMELIER & CONCIERGE MODALS ---
function openSommelierModal() {
    toggleMobileSidebar(false);
    document.getElementById('sommelier-modal').classList.remove('hidden');
}

function closeSommelierModal() {
    document.getElementById('sommelier-modal').classList.add('hidden');
}

function openConciergeModal() {
    toggleMobileSidebar(false);
    document.getElementById('concierge-modal').classList.remove('hidden');
}

function closeConciergeModal() {
    document.getElementById('concierge-modal').classList.add('hidden');
}

function handleConciergeSubmit(e) {
    e.preventDefault();
    closeConciergeModal();
    e.target.reset();
    showToast('Private Concierge request received. Our Head Sommelier will reach out shortly.');
}

// --- TOAST NOTIFICATION SYSTEM ---
function showToast(message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'pointer-events-auto flex items-center gap-2.5 bg-obsidian-950 text-parchment-100 px-4 py-3 rounded-xl shadow-2xl border border-gold-400/40 text-xs sm:text-sm font-medium transition-all duration-300';
    toast.innerHTML = `
        <i data-lucide="wine" class="w-4 h-4 text-gold-400 shrink-0"></i>
        <span>${message}</span>
    `;
    container.appendChild(toast);
    lucide.createIcons();

    setTimeout(() => {
        toast.classList.add('opacity-0', 'translate-y-2');
        setTimeout(() => toast.remove(), 300);
    }, 3400);
}

// Currency: the app keeps every price in USD; this converts what is shown
const CURRENCIES = {
    USD: { symbol: '$', name: 'US Dollar', rate: 1 },
    KES: { symbol: 'KSh\u00a0', name: 'Kenyan Shilling', rate: 129.5, decimals: 0 },
    EUR: { symbol: '€', name: 'Euro', rate: 0.92 },
    GBP: { symbol: '£', name: 'British Pound', rate: 0.79 },
    AED: { symbol: 'AED\u00a0', name: 'UAE Dirham', rate: 3.67 },
    ZAR: { symbol: 'R\u00a0', name: 'South African Rand', rate: 18.15 }
};
const CURRENCY_KEY = 'cask-vine-currency';
let currencyCode = 'USD';
let customRates = {};
try {
    const saved = JSON.parse(localStorage.getItem(CURRENCY_KEY)) || {};
    if (CURRENCIES[saved.code]) currencyCode = saved.code;
    customRates = saved.rates || {};
} catch (e) {}

function activeRate() {
    return customRates[currencyCode] || CURRENCIES[currencyCode].rate;
}
function localAmount(usd) {
    return Math.round(usd * activeRate());
}
function usdFromInput(id) {
    return parseFloat(document.getElementById(id).value) / activeRate();
}

(function () {
    const originals = new WeakMap();
    const money = /\$\s?(\d{1,3}(?:,\d{3})+|\d+)(\.\d+)?/g;

    function convertText(node) {
        const current = node.nodeValue;
        let record = originals.get(node);
        if (!record || record.out !== current) {
            if (!current.includes('$')) return;
            record = { src: current };
        }
        const currency = CURRENCIES[currencyCode];
        let out = record.src;
        if (currencyCode !== 'USD') {
            out = out.replace(money, (match, whole, fraction) => {
                const usd = parseFloat(whole.replace(/,/g, '') + (fraction || ''));
                const digits = currency.decimals ?? (fraction ? fraction.length - 1 : 0);
                return currency.symbol + (usd * activeRate()).toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
            }).replace(/\(\$\)/g, `(${currency.symbol.trim()})`).replace(/^(\s*)\$(\s*)$/, `$1${currency.symbol.trim()}$2`);
        }
        record.out = out;
        originals.set(node, record);
        if (out !== current) node.nodeValue = out;
    }

    function convertTree(root) {
        if (root.nodeType === Node.TEXT_NODE) return convertText(root);
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            if (!node.parentElement.closest('script, style, #currency-box')) convertText(node);
        }
    }

    const box = document.createElement('div');
    box.id = 'currency-box';
    box.innerHTML = `
        <label for="currency-select">Currency</label>
        <select id="currency-select">${Object.entries(CURRENCIES).map(([code, c]) => `<option value="${code}">${code} - ${c.name}</option>`).join('')}</select>
        <div id="currency-rate-row">1 USD = <input id="currency-rate" type="number" min="0" step="any" aria-label="Exchange rate"> <span id="currency-rate-code"></span> <button type="button" id="currency-reset">Reset</button></div>`;
    document.querySelector('#sidebar > div').after(box);
    const select = box.querySelector('#currency-select');
    const rateInput = box.querySelector('#currency-rate');

    // Typed price fields hold the selected currency
    const priceInputs = ['filter-min-price', 'filter-max-price', 'sell-price', 'calc-tradein']
        .map(id => document.getElementById(id)).filter(Boolean);
    priceInputs.forEach(input => { input.dataset.min = input.min; input.dataset.step = input.step; });
    let shownRate = 1;

    function refresh() {
        const rate = activeRate();
        const symbol = CURRENCIES[currencyCode].symbol.trim();
        select.value = currencyCode;
        rateInput.value = rate;
        box.querySelector('#currency-rate-code').textContent = currencyCode;
        box.querySelector('#currency-rate-row').hidden = currencyCode === 'USD';
        priceInputs.forEach(input => {
            if (input.value !== '' && Number(input.value) !== 0) input.value = Math.round(input.value / shownRate * rate);
            if (input.dataset.min) input.min = Math.floor(input.dataset.min * rate);
            if (input.dataset.step) input.step = currencyCode === 'USD' ? input.dataset.step : 'any';
            const prefix = input.parentElement.querySelector('span');
            if (prefix) input.style.paddingLeft = symbol.length > 1 ? `${symbol.length * 0.55 + 1}rem` : '';
        });
        shownRate = rate;
        convertTree(document.body);
    }

    function save() {
        try { localStorage.setItem(CURRENCY_KEY, JSON.stringify({ code: currencyCode, rates: customRates })); } catch (e) {}
    }
    select.addEventListener('change', () => { currencyCode = select.value; save(); refresh(); });
    rateInput.addEventListener('change', () => {
        const value = parseFloat(rateInput.value);
        if (value > 0) customRates[currencyCode] = value;
        save(); refresh();
    });
    box.querySelector('#currency-reset').addEventListener('click', () => { delete customRates[currencyCode]; save(); refresh(); });

    new MutationObserver(changes => {
        changes.forEach(change => {
            if (change.type === 'characterData') {
                if (!change.target.parentElement?.closest('#currency-box')) convertText(change.target);
            } else {
                change.addedNodes.forEach(added => { if (added.parentElement && !added.parentElement.closest('#currency-box')) convertTree(added); });
            }
        });
    }).observe(document.body, { childList: true, characterData: true, subtree: true });

    document.addEventListener('DOMContentLoaded', refresh);
})();
