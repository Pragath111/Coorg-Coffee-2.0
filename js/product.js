/**
 * Coorg Coffee Store - Dynamic Product Details & Dynamic Variant Pricing Logic
 */

document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("product-detail-container")) return;

    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get("id") || "coorg-coffee-powder-normal";
    const product = getProductById(productId) || PRODUCTS_DATA[0];

    let selectedWeight = product.weightOptions[0] || product.weight;
    let currentPrice = (product.weightPrices && product.weightPrices[selectedWeight]) ? product.weightPrices[selectedWeight] : product.price;
    let currentQty = 1;

    renderProductDetails(product);
    renderRelatedProducts(product);

    function renderProductDetails(p) {
        document.title = `${p.name} | Coorg Coffee Store`;
        const container = document.getElementById("product-detail-container");
        if (!container) return;

        container.innerHTML = `
            <div class="product-detail-grid">
                <!-- Gallery Column -->
                <div class="product-gallery">
                    <div class="gallery-main">
                        <img id="main-product-img" src="${p.image}" alt="${p.name}">
                    </div>
                    <div class="gallery-thumbs">
                        ${p.gallery.map((imgUrl, idx) => `
                            <div class="thumb-item ${idx === 0 ? 'active' : ''}" data-src="${imgUrl}">
                                <img src="${imgUrl}" alt="${p.name} thumbnail ${idx + 1}">
                            </div>
                        `).join("")}
                    </div>
                    <p class="image-disclaimer" style="font-size:0.75rem; color:var(--beige); text-align:center; margin-top:10px; font-style:italic; letter-spacing:0.02em;">
                        *Images are for representation only. Actual product packaging may vary.
                    </p>
                </div>

                <!-- Specs & WhatsApp Purchase Column -->
                <div class="product-detail-info">
                    <span class="eyebrow">${p.category} &bull; ${p.origin}</span>
                    <h1 class="product-detail-title">${p.name}</h1>
                    <p class="lead">${p.shortDesc}</p>
                    
                    <div class="product-detail-price">
                        ₹<span id="display-price">${currentPrice}</span>
                        ${p.prevPrice ? `<span class="prev" id="display-prev-price">₹${Math.round(currentPrice * 1.12)}</span>` : ""}
                    </div>

                    <!-- Weight Selector -->
                    <div class="weight-selector">
                        <span class="selector-label">Select Package / Quantity:</span>
                        <div class="weight-options">
                            ${p.weightOptions.map((wt) => {
                                const wtPrice = (p.weightPrices && p.weightPrices[wt]) ? p.weightPrices[wt] : p.price;
                                return `
                                    <button class="weight-btn ${wt === selectedWeight ? 'active' : ''}" data-weight="${wt}" data-price="${wtPrice}">
                                        ${wt} &bull; ₹${wtPrice}
                                    </button>
                                `;
                            }).join("")}
                        </div>
                    </div>

                    <!-- Quantity & WhatsApp Action -->
                    <div class="action-row">
                        <div class="qty-picker">
                            <button class="qty-btn" id="qty-minus" aria-label="Decrease quantity">-</button>
                            <input type="text" id="qty-val" class="qty-input" value="1" readonly aria-label="Selected quantity">
                            <button class="qty-btn" id="qty-plus" aria-label="Increase quantity">+</button>
                        </div>
                        <a href="${getWhatsAppOrderUrl(p.name, selectedWeight, currentPrice, currentQty)}" target="_blank" rel="noopener" class="btn btn-whatsapp" id="btn-whatsapp-order" style="flex:1;">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
                            </svg>
                            Order on WhatsApp (₹<span id="btn-total-price">${currentPrice * currentQty}</span>)
                        </a>
                    </div>

                    <!-- Tabs Accordion -->
                    <div class="product-tabs">
                        <div class="tab-accordion-item open">
                            <div class="tab-header">
                                <span>Product Description</span>
                                <span>&minus;</span>
                            </div>
                            <div class="tab-content">
                                <p>${p.fullDesc}</p>
                            </div>
                        </div>

                        <div class="tab-accordion-item">
                            <div class="tab-header">
                                <span>Ingredients & Composition</span>
                                <span>&#43;</span>
                            </div>
                            <div class="tab-content">
                                <p>${p.ingredients}</p>
                            </div>
                        </div>

                        <div class="tab-accordion-item">
                            <div class="tab-header">
                                <span>Origin & Estate Notes</span>
                                <span>&#43;</span>
                            </div>
                            <div class="tab-content">
                                <p><strong>Estate Origin:</strong> ${p.origin}</p>
                                <p>Cultivated under dense shade tree canopies in the mist-kissed hills of Kodagu, Karnataka. Hand-harvested and traditional wood-fire / sun-drying methods used to preserve pristine aroma and flavor.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // Update WhatsApp URL and displayed prices
        function updateOrderDisplay() {
            const displayPriceEl = document.getElementById("display-price");
            const btnTotalPriceEl = document.getElementById("btn-total-price");
            const btn = document.getElementById("btn-whatsapp-order");

            if (displayPriceEl) displayPriceEl.textContent = currentPrice;
            if (btnTotalPriceEl) btnTotalPriceEl.textContent = currentPrice * currentQty;
            if (btn) {
                btn.href = getWhatsAppOrderUrl(p.name, selectedWeight, currentPrice, currentQty);
            }
        }

        // Thumbnail Click Listener
        const mainImg = document.getElementById("main-product-img");
        const thumbs = container.querySelectorAll(".thumb-item");
        thumbs.forEach(thumb => {
            thumb.addEventListener("click", () => {
                thumbs.forEach(t => t.classList.remove("active"));
                thumb.classList.add("active");
                mainImg.src = thumb.getAttribute("data-src");
            });
        });

        // Weight Button Click Listener
        const weightBtns = container.querySelectorAll(".weight-btn");
        weightBtns.forEach(btn => {
            btn.addEventListener("click", (e) => {
                weightBtns.forEach(b => b.classList.remove("active"));
                const target = e.currentTarget || e.target;
                target.classList.add("active");
                selectedWeight = target.getAttribute("data-weight");
                currentPrice = parseInt(target.getAttribute("data-price"), 10) || p.price;
                updateOrderDisplay();
            });
        });

        // Quantity Listeners
        const qtyVal = document.getElementById("qty-val");
        document.getElementById("qty-minus").addEventListener("click", () => {
            if (currentQty > 1) {
                currentQty--;
                qtyVal.value = currentQty;
                updateOrderDisplay();
            }
        });
        document.getElementById("qty-plus").addEventListener("click", () => {
            if (currentQty < 20) {
                currentQty++;
                qtyVal.value = currentQty;
                updateOrderDisplay();
            }
        });

        // Accordion Tabs Listener
        const accordionHeaders = container.querySelectorAll(".tab-header");
        accordionHeaders.forEach(header => {
            header.addEventListener("click", () => {
                const item = header.parentElement;
                const isOpen = item.classList.contains("open");
                container.querySelectorAll(".tab-accordion-item").forEach(i => {
                    i.classList.remove("open");
                    const icon = i.querySelector(".tab-header span:last-child");
                    if (icon) icon.innerHTML = "&#43;";
                });
                if (!isOpen) {
                    item.classList.add("open");
                    const icon = header.querySelector("span:last-child");
                    if (icon) icon.innerHTML = "&minus;";
                }
            });
        });
    }

    function renderRelatedProducts(currentProd) {
        const relatedGrid = document.getElementById("related-products-grid");
        if (!relatedGrid) return;

        const related = PRODUCTS_DATA
            .filter(p => p.id !== currentProd.id)
            .slice(0, 4);

        relatedGrid.innerHTML = related.map(p => {
            const defWeight = p.weightOptions[0] || p.weight;
            const defPrice = (p.weightPrices && p.weightPrices[defWeight]) ? p.weightPrices[defWeight] : p.price;
            const waUrl = getWhatsAppOrderUrl(p.name, defWeight, defPrice);
            return `
                <div class="product-card">
                    ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
                    <div class="product-image-wrap">
                        <a href="product.html?id=${p.id}">
                            <img src="${p.image}" alt="${p.name}" loading="lazy">
                        </a>
                    </div>
                    <div class="product-info">
                        <span class="product-category-label">${p.category}</span>
                        <h3 class="product-title">
                            <a href="product.html?id=${p.id}">${p.name}</a>
                        </h3>
                        <p class="product-weight">${p.weightOptions.join(" / ")}</p>
                        <div class="product-price-row">
                            <span class="product-price">₹${defPrice}</span>
                            <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">Order &rarr;</a>
                        </div>
                    </div>
                </div>
            `;
        }).join("");
    }
});
