import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { Product, ProductFilter, getStockStatus } from '../types/product';
import { StockFilter } from '../components/StockFilter';
import { StockTable } from '../components/StockTable';
import productsData from '../data/products.json';
import '../styles/hermes-theme.css';

// ─── Types ───────────────────────────────────────────────────────────────────

interface StockStats {
  total: number;
  parfum: number;
  maroquinerie: number;
  disponible: number;
  faible: number;
  rupture: number;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const filterProducts = (products: Product[], filter: ProductFilter): Product[] => {
  let result = [...products];

  // Category filter
  if (filter.category !== 'all') {
    result = result.filter((p) => p.category === filter.category);
  }

  // Search filter
  if (filter.search.trim()) {
    const q = filter.search.toLowerCase().trim();
    result = result.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.variants.some((v) => v.toLowerCase().includes(q))
    );
  }

  // Sort
  result.sort((a, b) => {
    let cmp = 0;
    if (filter.sortBy === 'name') {
      cmp = a.name.localeCompare(b.name, 'fr');
    } else if (filter.sortBy === 'price') {
      cmp = a.price - b.price;
    } else if (filter.sortBy === 'quantity') {
      cmp = a.quantity - b.quantity;
    }
    return filter.sortOrder === 'asc' ? cmp : -cmp;
  });

  return result;
};

const computeStats = (products: Product[]): StockStats => {
  return {
    total: products.length,
    parfum: products.filter((p) => p.category === 'parfum').length,
    maroquinerie: products.filter((p) => p.category === 'maroquinerie').length,
    disponible: products.filter((p) => getStockStatus(p.quantity) === 'disponible').length,
    faible: products.filter((p) => getStockStatus(p.quantity) === 'faible').length,
    rupture: products.filter((p) => getStockStatus(p.quantity) === 'rupture').length,
  };
};

// ─── Component ───────────────────────────────────────────────────────────────

const HermesStockPage: React.FC = () => {
  const allProducts: Product[] = productsData.products as Product[];

  const [filter, setFilter] = useState<ProductFilter>({
    category: 'all',
    search: '',
    sortBy: 'name',
    sortOrder: 'asc',
  });

  const [showScrollTop, setShowScrollTop] = useState(false);

  // Listen for scroll to show scroll-to-top button
  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleFilterChange = useCallback((newFilter: ProductFilter) => {
    setFilter(newFilter);
  }, []);

  const handleSort = useCallback(
    (column: ProductFilter['sortBy']) => {
      setFilter((prev) => ({
        ...prev,
        sortBy: column,
        sortOrder: prev.sortBy === column && prev.sortOrder === 'asc' ? 'desc' : 'asc',
      }));
    },
    []
  );

  const filteredProducts = useMemo(
    () => filterProducts(allProducts, filter),
    [allProducts, filter]
  );

  const parfumProducts = useMemo(
    () => filteredProducts.filter((p) => p.category === 'parfum'),
    [filteredProducts]
  );

  const maroquinerieProducts = useMemo(
    () => filteredProducts.filter((p) => p.category === 'maroquinerie'),
    [filteredProducts]
  );

  const stats = useMemo(() => computeStats(allProducts), [allProducts]);

  const counts = useMemo(
    () => ({
      all: allProducts.length,
      parfum: allProducts.filter((p) => p.category === 'parfum').length,
      maroquinerie: allProducts.filter((p) => p.category === 'maroquinerie').length,
    }),
    [allProducts]
  );

  const showBothSections = filter.category === 'all';

  return (
    <>
      {/* ── Header ── */}
      <header className="hermes-header" role="banner">
        <div className="hermes-logo">
          {/* Hermès Orange Rectangle Logo mark */}
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect width="36" height="36" rx="2" fill="#E36020" />
            <text
              x="50%"
              y="56%"
              dominantBaseline="middle"
              textAnchor="middle"
              fill="white"
              fontFamily="Georgia, serif"
              fontSize="22"
              fontWeight="400"
              letterSpacing="1"
            >
              H
            </text>
          </svg>
          <div>
            <div className="hermes-logo-text">Hermès</div>
            <div className="hermes-logo-sub">Maison fondée en 1837</div>
          </div>
        </div>
        <div className="hermes-badge" aria-label="Module de gestion des stocks">
          Gestion des Stocks
        </div>
      </header>

      {/* ── Main ── */}
      <main className="hermes-main" role="main" id="main-content">
        {/* Page Title */}
        <h1 className="page-title">Inventaire des Collections</h1>
        <p className="page-subtitle">Parfums & Maroquineries — Saison 2026</p>

        {/* Stats Overview */}
        <section aria-label="Résumé de l'inventaire" className="stats-grid">
          <div className="stat-card" role="region" aria-label="Total produits">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Produits total</div>
          </div>
          <div className="stat-card" role="region" aria-label="Parfums">
            <div className="stat-value">{stats.parfum}</div>
            <div className="stat-label">Parfums</div>
          </div>
          <div className="stat-card" role="region" aria-label="Maroquinerie">
            <div className="stat-value">{stats.maroquinerie}</div>
            <div className="stat-label">Maroquinerie</div>
          </div>
          <div className="stat-card" role="region" aria-label="Disponibles">
            <div className="stat-value" style={{ color: 'var(--status-available-text)' }}>
              {stats.disponible}
            </div>
            <div className="stat-label">Disponibles</div>
          </div>
          <div className="stat-card" role="region" aria-label="Stock faible">
            <div className="stat-value" style={{ color: 'var(--status-low-text)' }}>
              {stats.faible}
            </div>
            <div className="stat-label">Stock faible</div>
          </div>
          <div
            className={`stat-card${stats.rupture > 0 ? ' accent' : ''}`}
            role="region"
            aria-label="Ruptures de stock"
          >
            <div className="stat-value">{stats.rupture}</div>
            <div className="stat-label">Ruptures</div>
          </div>
        </section>

        {/* Filter Bar */}
        <StockFilter
          filter={filter}
          onFilterChange={handleFilterChange}
          counts={counts}
        />

        {/* Stock Tables */}
        {filteredProducts.length === 0 ? (
          <div
            className="stock-table-wrapper"
            role="status"
            aria-live="polite"
            aria-label="Aucun résultat"
          >
            <div className="empty-state">
              <div className="empty-state-icon">◎</div>
              <p className="empty-state-text">Aucun produit ne correspond à votre recherche</p>
              <p className="empty-state-sub">
                Essayez avec d'autres termes ou réinitialisez les filtres
              </p>
            </div>
          </div>
        ) : showBothSections ? (
          <>
            {parfumProducts.length > 0 && (
              <section aria-label="Section Parfums">
                <StockTable
                  products={parfumProducts}
                  category="parfum"
                  title="Parfums"
                  sortBy={filter.sortBy}
                  sortOrder={filter.sortOrder}
                  onSort={handleSort}
                />
              </section>
            )}
            {maroquinerieProducts.length > 0 && (
              <section aria-label="Section Maroquinerie">
                <StockTable
                  products={maroquinerieProducts}
                  category="maroquinerie"
                  title="Maroquinerie"
                  sortBy={filter.sortBy}
                  sortOrder={filter.sortOrder}
                  onSort={handleSort}
                />
              </section>
            )}
          </>
        ) : (
          <section aria-label={`Section ${filter.category}`}>
            <StockTable
              products={filteredProducts}
              category={filter.category}
              title={filter.category === 'parfum' ? 'Parfums' : 'Maroquinerie'}
              sortBy={filter.sortBy}
              sortOrder={filter.sortOrder}
              onSort={handleSort}
            />
          </section>
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="hermes-footer" role="contentinfo">
        <div className="footer-logo">Hermès</div>
        <p className="footer-text">
          Système de gestion d'inventaire — Confidentiel — {new Date().getFullYear()}
        </p>
      </footer>

      {/* ── Scroll to top ── */}
      <button
        className={`scroll-top-btn${showScrollTop ? ' visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Retour en haut de page"
        tabIndex={showScrollTop ? 0 : -1}
      >
        ↑
      </button>
    </>
  );
};

export default HermesStockPage;
