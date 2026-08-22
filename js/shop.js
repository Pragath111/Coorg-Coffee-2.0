/**
 * Coorg Coffee Store - Shop Page Logic (Filtering, Sorting, Search, Quick View, WhatsApp Ordering)
 */

document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("products-grid")) return;

    // Read initial category from URL param (e.g. ?cat=Coffee)
    const urlParams = new URLSearchParams(window.location.search);
    let currentCategory = urlParams.get("cat") || "All";
    let currentSearch = "";
    let currentSort = "featured";

    initShopControls();
    renderShopProducts();
    initQuickViewModal();

    function initShopControls() {
        // Category Filter Tabs
        const categoryBtns = document.querySelectorAll(".category-tabs .tab-btn");
        categoryBtns.forEach(btn => {
            const btnCat = btn.getAttribute("data-category");
            if (btnCat.toLowerCase() === currentCategory.toLowerCase()) {
                categoryBtns.forEach(b => b.classList.remove("active"));
                btn.classList.add("active");
            }

            btn.addEventListener("click", (e) => {
                categoryBtns.forEach(b => b.classList.remove("active"));
                e.target.classList.add("active");
                currentCategory = e.target.getAttribute("data-category");
                renderShopProducts();
            });
        });

        // Search Input
        const searchInput = document.getElementById("shop-search-input");
        if (searchInput) {
            searchInput.addEventListener("input", (e) => {
                currentSearch = e.target.value.trim().toLowerCase();
                renderShopProducts();
            });
        }

        // Sort Selector
        const sortSelect = document.getElementById("shop-sort-select");
        if (sortSelect) {
            sortSelect.addEventListener("change", (e) => {
                currentSort = e.target.value;
                renderShopProducts();
            });
        }
    }

    function renderShopProducts() {
        const grid = document.getElementById("products-grid");
        const countEl = document.getElementById("product-count-display");
        if (!grid) return;

        let filtered = [...PRODUCTS_DATA];

        // Apply category filter
        if (currentCategory && currentCategory !== "All") {
            filtered = filtered.filter(p => p.category.toLowerCase() === currentCategory.toLowerCase());
        }

        // Apply search filter
        if (currentSearch) {
            filtered = filtered.filter(p =>
                p.name.toLowerCase().includes(currentSearch) ||
                p.category.toLowerCase().includes(currentSearch) ||
                p.shortDesc.toLowerCase().includes(currentSearch) ||
                p.fullDesc.toLowerCase().includes(currentSearch)
            );
        }

        // Apply sorting
        if (currentSort === "price-low") {
            filtered.sort((a, b) => a.price - b.price);
        } else if (currentSort === "price-high") {
            filtered.sort((a, b) => b.price - a.price);
        } else if (currentSort === "newest") {
            filtered.sort((a, b) => (b.badge === "BESTSELLER" ? 1 : 0) - (a.badge === "BESTSELLER" ? 1 : 0));
        }

        if (countEl) {
            countEl.textContent = `Showing ${filtered.length} Coorg ${filtered.length === 1 ? 'specialty' : 'specialties'}`;
        }

        if (filtered.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 60px 20px;">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--sage)" stroke-width="1.5" style="margin-bottom:15px;">
                        <circle cx="11" cy="11" r="8"></circle>
                        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                    </svg>
                    <h3 style="color:var(--forest); margin-bottom:8px;">No Coorg items found</h3>
                    <p style="color:rgba(33,25,20,0.6);">Try clearing your search or selecting another category.</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = filtered.map(p => {
            const defWeight = p.weightOptions[0] || p.weight;
            const defPrice = (p.weightPrices && p.weightPrices[defWeight]) ? p.weightPrices[defWeight] : p.price;
            const waUrl = getWhatsAppOrderUrl(p.name, defWeight, defPrice);
            const weightOptionsDisplay = p.weightOptions.join(" &bull; ");

            return `
                <div class="product-card">
                    ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
                    <div class="product-image-wrap">
                        <a href="product.html?id=${p.id}" aria-label="View ${p.name}">
                            <img src="${p.image}" alt="${p.name}" loading="lazy">
                        </a>
                        <button class="product-quick-add quick-view-btn" data-id="${p.id}">Quick View</button>
                    </div>
                    <div class="product-info">
                        <span class="product-category-label">${p.category}</span>
                        <h3 class="product-title">
                            <a href="product.html?id=${p.id}">${p.name}</a>
                        </h3>
                        <p class="product-weight">${weightOptionsDisplay}</p>
                        <div class="product-price-row">
                            <span class="product-price">
                                ₹${defPrice}
                                ${p.prevPrice ? `<span class="prev-price">₹${p.prevPrice}</span>` : ""}
                            </span>
                            <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm" aria-label="Order ${p.name} on WhatsApp">
                                Order &rarr;
                            </a>
                        </div>
                    </div>
                </div>
            `;
        }).join("");

        // Attach Quick View Listeners
        grid.querySelectorAll(".quick-view-btn").forEach(btn => {
            btn.addEventListener("click", (e) => {
                const id = e.target.getAttribute("data-id");
                openQuickView(id);
            });
        });
    }

    function initQuickViewModal() {
        let modal = document.getElementById("quick-view-modal");
        if (!modal) {
            modal = document.createElement("div");
            modal.id = "quick-view-modal";
            modal.className = "search-modal";
            modal.innerHTML = `
                <div class="search-modal-content" style="max-width:780px;">
                    <button class="search-modal-close" id="quick-view-close" aria-label="Close modal">&times;</button>
                    <div id="quick-view-body"></div>
                </div>
            `;
            document.body.appendChild(modal);

            modal.addEventListener("click", (e) => {
                if (e.target === modal || e.target.id === "quick-view-close") {
                    modal.classList.remove("active");
                    document.body.style.overflow = "";
                }
            });

            document.addEventListener("keydown", (e) => {
                if (e.key === "Escape" && modal.classList.contains("active")) {
                    modal.classList.remove("active");
                    document.body.style.overflow = "";
                }
            });
        }
    }

    function openQuickView(id) {
        const product = getProductById(id);
        const modal = document.getElementById("quick-view-modal");
        const body = document.getElementById("quick-view-body");
        if (!product || !modal || !body) return;

        let selectedWeight = product.weightOptions[0] || product.weight;
        let selectedPrice = (product.weightPrices && product.weightPrices[selectedWeight]) ? product.weightPrices[selectedWeight] : product.price;

        body.innerHTML = `
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap: 2rem; align-items: center;">
                <div>
                    <img src="${product.image}" alt="${product.name}" style="width:100%; height:320px; object-fit:cover; border:1px solid var(--border-subtle)">
                    <p style="font-size:0.72rem; color:rgba(33,25,20,0.55); margin-top:6px; font-style:italic; text-align:center;">
                        *Images are for representation only. Actual product packaging may vary.
                    </p>
                </div>
                <div>
                    <span class="eyebrow">${product.category} &bull; ${product.origin}</span>
                    <h2 style="font-size:1.6rem; margin-bottom:0.4rem; color:var(--forest);">${product.name}</h2>
                    <p style="font-size:0.88rem; color:rgba(33,25,20,0.75); margin-bottom:0.8rem;">${product.shortDesc}</p>
                    
                    <div style="font-family:var(--font-heading); font-size:1.6rem; font-weight:700; color:var(--coffee); margin-bottom:1rem;">
                        ₹<span id="qv-price">${selectedPrice}</span>
                    </div>

                    <div style="margin-bottom:1.2rem;">
                        <span style="font-size:0.75rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; display:block; margin-bottom:6px; color:var(--forest);">Select Option:</span>
                        <div style="display:flex; gap:8px; flex-wrap:wrap;">
                            ${product.weightOptions.map(wt => {
            const pPrice = (product.weightPrices && product.weightPrices[wt]) ? product.weightPrices[wt] : product.price;
            return `
                                    <button class="weight-btn ${wt === selectedWeight ? 'active' : ''} qv-wt-btn" data-weight="${wt}" data-price="${pPrice}" style="padding:6px 12px; font-size:0.82rem;">
                                        ${wt} &bull; ₹${pPrice}
                                    </button>
                                `;
        }).join("")}
                        </div>
                    </div>

                    <div style="display:flex; gap:10px; flex-wrap:wrap;">
                        <a href="${getWhatsAppOrderUrl(product.name, selectedWeight, selectedPrice)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm" id="qv-wa-btn">
                            Order on WhatsApp &rarr;
                        </a>
                        <a href="product.html?id=${product.id}" class="btn btn-secondary btn-sm">Full Details</a>
                    </div>
                </div>
            </div>
        `;

        const qvBtns = body.querySelectorAll(".qv-wt-btn");
        qvBtns.forEach(btn => {
            btn.addEventListener("click", (e) => {
                qvBtns.forEach(b => b.classList.remove("active"));
                const target = e.currentTarget || e.target;
                target.classList.add("active");
                selectedWeight = target.getAttribute("data-weight");
                selectedPrice = parseInt(target.getAttribute("data-price"), 10) || product.price;

                const qvPriceEl = document.getElementById("qv-price");
                const qvWaBtn = document.getElementById("qv-wa-btn");
                if (qvPriceEl) qvPriceEl.textContent = selectedPrice;
                if (qvWaBtn) qvWaBtn.href = getWhatsAppOrderUrl(product.name, selectedWeight, selectedPrice);
            });
        });

        modal.classList.add("active");
        document.body.style.overflow = "hidden";
    }
});
