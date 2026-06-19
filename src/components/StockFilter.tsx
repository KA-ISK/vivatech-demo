import React from 'react';
import { ProductFilter, ProductCategory } from '../types/product';

interface StockFilterProps {
  filter: ProductFilter;
  onFilterChange: (filter: ProductFilter) => void;
  counts: {
    all: number;
    parfum: number;
    maroquinerie: number;
  };
}

const CATEGORIES: Array<{ value: ProductFilter['category']; label: string; emoji: string }> = [
  { value: 'all', label: 'Tous', emoji: '✦' },
  { value: 'parfum', label: 'Parfums', emoji: '◎' },
  { value: 'maroquinerie', label: 'Maroquinerie', emoji: '◈' },
];

const SORT_OPTIONS: Array<{ value: ProductFilter['sortBy']; label: string }> = [
  { value: 'name', label: 'Nom' },
  { value: 'price', label: 'Prix' },
  { value: 'quantity', label: 'Quantité' },
];

export const StockFilter: React.FC<StockFilterProps> = ({ filter, onFilterChange, counts }) => {
  const handleCategoryChange = (category: ProductFilter['category']) => {
    onFilterChange({ ...filter, category });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onFilterChange({ ...filter, search: e.target.value });
  };

  const handleSortByChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    onFilterChange({ ...filter, sortBy: e.target.value as ProductFilter['sortBy'] });
  };

  const handleSortOrderToggle = () => {
    onFilterChange({ ...filter, sortOrder: filter.sortOrder === 'asc' ? 'desc' : 'asc' });
  };

  const getCategoryCount = (value: ProductFilter['category']): number => {
    if (value === 'all') return counts.all;
    return counts[value];
  };

  return (
    <div className="filter-bar" role="search" aria-label="Filtres des produits">
      {/* Category Tabs */}
      <div className="filter-tabs" role="tablist" aria-label="Catégories">
        {CATEGORIES.map(({ value, label }) => (
          <button
            key={value}
            role="tab"
            aria-selected={filter.category === value}
            className={`filter-tab${filter.category === value ? ' active' : ''}`}
            onClick={() => handleCategoryChange(value)}
          >
            {label}
            <span
              style={{
                marginLeft: '6px',
                fontSize: '0.65rem',
                opacity: 0.75,
              }}
            >
              ({getCategoryCount(value)})
            </span>
          </button>
        ))}
      </div>

      {/* Search Input */}
      <div className="search-input-wrap">
        <span className="search-icon" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </span>
        <input
          type="search"
          className="search-input"
          placeholder="Rechercher un produit…"
          value={filter.search}
          onChange={handleSearchChange}
          aria-label="Rechercher un produit"
        />
      </div>

      {/* Sort Controls */}
      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        <label
          htmlFor="sort-by"
          style={{
            fontSize: '0.7rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: 'var(--hermes-warm-gray)',
            whiteSpace: 'nowrap',
          }}
        >
          Trier par
        </label>
        <select
          id="sort-by"
          className="sort-select"
          value={filter.sortBy}
          onChange={handleSortByChange}
          aria-label="Trier par"
        >
          {SORT_OPTIONS.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>

        <button
          onClick={handleSortOrderToggle}
          aria-label={`Ordre: ${filter.sortOrder === 'asc' ? 'croissant' : 'décroissant'}`}
          style={{
            padding: '7px 10px',
            border: '1px solid var(--hermes-light-gray)',
            borderRadius: 'var(--radius-md)',
            background: 'var(--hermes-beige-light)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            transition: 'all var(--transition-fast)',
            color: 'var(--hermes-taupe)',
          }}
          title={filter.sortOrder === 'asc' ? 'Tri croissant' : 'Tri décroissant'}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            style={{
              transform: filter.sortOrder === 'desc' ? 'scaleY(-1)' : 'scaleY(1)',
              transition: 'transform var(--transition-fast)',
            }}
          >
            <path d="M3 6h18M7 12h10M11 18h2" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default StockFilter;
