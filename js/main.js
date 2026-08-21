/**
 * Coorg Coffee Store - Main Application Logic (Vanilla JS)
 */

document.addEventListener("DOMContentLoaded", () => {
    initSecurityProtection();
    initPreloader();
    initHeaderScroll();
    initMobileNav();
    initSearchModal();
    initScrollReveal();
    highlightActiveNavLink();
});

// Preloader loader animation handling
function initPreloader() {
    const loader = document.getElementById("page-loader");
    if (!loader) return;

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.classList.add("fade-out");
        }, 400);
    });

    // Fallback hide after 1.5 seconds in case window.load already fired
    setTimeout(() => {
        if (loader && !loader.classList.contains("fade-out")) {
            loader.classList.add("fade-out");
        }
    }, 1500);
}

// Sticky Header Shrink & Blur Effect on Scroll
function initHeaderScroll() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    });
}

// Active Nav Link Highlight based on current page URL & query parameters
function highlightActiveNavLink() {
    const currentPath = window.location.pathname.split("/").pop() || "index.html";
    const currentSearch = window.location.search;
    const fullCurrent = currentSearch ? `${currentPath}${currentSearch}` : currentPath;

    const navLinks = document.querySelectorAll(".nav-link, .drawer-links a");

    let exactMatchFound = false;

    // First pass: look for exact match with search params (e.g. shop.html?cat=Coffee)
    if (currentSearch) {
        navLinks.forEach(link => {
            const href = link.getAttribute("href");
            if (href === fullCurrent) {
                link.classList.add("active");
                exactMatchFound = true;
            } else {
                link.classList.remove("active");
            }
        });
    }

    // Fallback pass: match by filename if no exact search query match was found
    if (!exactMatchFound) {
        navLinks.forEach(link => {
            const href = link.getAttribute("href");
            if (!href) return;
            const linkBase = href.split("?")[0];
            if (href.indexOf("?") === -1 && (linkBase === currentPath || (currentPath === "" && linkBase === "index.html"))) {
                link.classList.add("active");
            } else if (!currentSearch) {
                link.classList.remove("active");
            }
        });
    }
}

// Accessible Mobile Navigation Drawer
function initMobileNav() {
    const trigger = document.getElementById("mobile-menu-trigger");
    const drawer = document.getElementById("mobile-drawer");
    const closeBtn = document.getElementById("mobile-drawer-close");

    if (!trigger || !drawer) return;

    function openDrawer() {
        drawer.classList.add("active");
        trigger.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
        drawer.classList.remove("active");
        trigger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
    }

    trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        openDrawer();
    });

    if (closeBtn) {
        closeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            closeDrawer();
        });
    }

    drawer.addEventListener("click", (e) => {
        if (e.target === drawer) {
            closeDrawer();
        }
    });

    // Close drawer when clicking any link inside drawer for seamless transitions
    const drawerInteractiveLinks = drawer.querySelectorAll(".drawer-links a, .drawer-brand, .drawer-whatsapp-cta");
    drawerInteractiveLinks.forEach(link => {
        link.addEventListener("click", () => {
            closeDrawer();
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer.classList.contains("active")) {
            closeDrawer();
        }
    });
}

// Live Global Search Modal
function initSearchModal() {
    const searchBtns = document.querySelectorAll(".search-trigger");
    const searchModal = document.getElementById("search-modal");
    const searchClose = document.getElementById("search-modal-close");
    const searchInput = document.getElementById("global-search-input");
    const searchResults = document.getElementById("search-modal-results");

    if (!searchModal) return;

    function openSearch() {
        searchModal.classList.add("active");
        document.body.style.overflow = "hidden";
        if (searchInput) {
            setTimeout(() => searchInput.focus(), 100);
        }
    }

    function closeSearch() {
        searchModal.classList.remove("active");
        document.body.style.overflow = "";
    }

    searchBtns.forEach(btn => btn.addEventListener("click", openSearch));
    if (searchClose) searchClose.addEventListener("click", closeSearch);

    searchModal.addEventListener("click", (e) => {
        if (e.target === searchModal) closeSearch();
    });

    if (searchInput && searchResults) {
        searchInput.addEventListener("input", (e) => {
            const query = e.target.value.trim();
            if (query.length < 2) {
                searchResults.innerHTML = `<p style="color: rgba(33,25,20,0.5); text-align:center; padding: 20px;">Type at least 2 characters to search products...</p>`;
                return;
            }

            const matches = searchProductsData(query);
            if (matches.length === 0) {
                searchResults.innerHTML = `<p style="color: rgba(33,25,20,0.6); text-align:center; padding: 20px;">No Coorg products found matching "${query}".</p>`;
            } else {
                searchResults.innerHTML = matches.map(p => {
                    const defWeight = p.weightOptions[0] || p.weight;
                    const defPrice = (p.weightPrices && p.weightPrices[defWeight]) ? p.weightPrices[defWeight] : p.price;
                    const waUrl = getWhatsAppOrderUrl(p.name, defWeight, defPrice);
                    return `
                        <div style="display:flex; align-items:center; justify-content:space-between; padding:12px 0; border-bottom:1px solid var(--border-subtle)">
                            <div style="display:flex; align-items:center; gap:12px">
                                <img src="${p.image}" alt="${p.name}" style="width:45px; height:45px; object-fit:cover; border-radius:3px;">
                                <div>
                                    <a href="product.html?id=${p.id}" style="font-weight:600; color:var(--forest);">${p.name}</a>
                                    <div style="font-size:0.75rem; color:var(--sage)">${p.category} &bull; ${p.weightOptions.join(" / ")} &bull; ₹${defPrice}</div>
                                </div>
                            </div>
                            <a href="${waUrl}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">Order &rarr;</a>
                        </div>
                    `;
                }).join("");
            }
        });
    }
}

// Scroll Reveal Animations with IntersectionObserver
function initScrollReveal() {
    const revealElements = document.querySelectorAll(".reveal");
    if (!revealElements.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    revealElements.forEach(el => observer.observe(el));
}

// Right Click & Developer Tools (Inspect) Protection
function initSecurityProtection() {
    // 1. Disable Right Click Context Menu
    document.addEventListener("contextmenu", (e) => {
        e.preventDefault();
        return false;
    });

    // 2. Disable Keyboard Shortcuts for Inspect / Developer Tools / Source Code
    document.addEventListener("keydown", (e) => {
        // F12 key
        if (e.key === "F12" || e.keyCode === 123) {
            e.preventDefault();
            return false;
        }

        // Ctrl + Shift + I (Inspect) or Cmd + Option + I (Mac)
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "I" || e.key === "i" || e.keyCode === 73)) {
            e.preventDefault();
            return false;
        }

        // Ctrl + Shift + J (Console) or Cmd + Option + J (Mac)
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "J" || e.key === "j" || e.keyCode === 74)) {
            e.preventDefault();
            return false;
        }

        // Ctrl + Shift + C (Inspect Element) or Cmd + Option + C (Mac)
        if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === "C" || e.key === "c" || e.keyCode === 67)) {
            e.preventDefault();
            return false;
        }

        // Ctrl + U (View Source) or Cmd + Option + U (Mac)
        if ((e.ctrlKey || e.metaKey) && (e.key === "U" || e.key === "u" || e.keyCode === 85)) {
            e.preventDefault();
            return false;
        }

        // Ctrl + S (Save Page) or Cmd + S (Mac)
        if ((e.ctrlKey || e.metaKey) && (e.key === "S" || e.key === "s" || e.keyCode === 83)) {
            e.preventDefault();
            return false;
        }
    });

    // 3. Disable image dragging
    document.addEventListener("dragstart", (e) => {
        if (e.target && e.target.nodeName === "IMG") {
            e.preventDefault();
            return false;
        }
    });
}

