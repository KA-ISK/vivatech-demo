import React, { useState } from 'react';
import { Product, ProductFilter, getStockStatus, getStockLabel } from '../types/product';

interface StockTableProps {
  products: Product[];
  category: ProductFilter['category'];
  title: string;
  sortBy: ProductFilter['sortBy'];
  sortOrder: ProductFilter['sortOrder'];
  onSort: (column: ProductFilter['sortBy']) => void;
}

const formatPrice = (price: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
};

const CategoryIcon: React.FC<{ category: Product['category'] }> = ({ category }) => {
  if (category === 'parfum') {
    return (
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        style={{ flexShrink: 0 }}
      >
        <path d="M12 2C10.34 2 9 3.34 9 5c0 1.1.6 2.08 1.5 2.6V9H9c-2.21 0-4 1.79-4 4v6c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-6c0-2.21-1.79-4-4-4h-1.5V7.6C14.4 7.08 15 6.1 15 5c0-1.66-1.34-3-3-3zm0 2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z" />
      </svg>
    );
  }
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path d="M20 6h-2.18c.07-.44.18-.86.18-1.3C18 2.1 15.9 0 13.3 0c-1.4 0-2.69.62-3.57 1.6L9 2.4 8.27 1.6C7.4.62 6.1 0 4.7 0 2.1 0 0 2.1 0 4.7c0 .44.11.86.18 1.3H0v2h20V6zM13.3 2c1.29 0 2.3 1.01 2.3 2.3 0 .99-.62 1.85-1.5 2.19V6H9.9v-.51C9.02 5.15 8.4 4.29 8.4 3.3 8.4 2.01 9.41 1 10.7 1zM4.7 2c1.29 0 2.3 1.01 2.3 2.3 0 .99-.62 1.85-1.5 2.19V6H2.9v-.51C2.02 5.15 1.4 4.29 1.4 3.3 1.4 2.01 2.41 1 3.7 1zM2 9h20v2H2V9zm0 4h20v7a2 2 0 01-2 2H4a2 2 0 01-2-2v-7z" />
    </svg>
  );
};

const SortIndicator: React.FC<{ column: string; sortBy: string; sortOrder: 'asc' | 'desc' }> = ({
  column,
  sortBy,
  sortOrder,
}) => {
  if (column !== sortBy) {
    return <span className="sort-indicator">↕</span>;
  }
  return (
    <span className="sort-indicator">{sortOrder === 'asc' ? '↑' : '↓'}</span>
  );
};

export const StockTable: React.FC<StockTableProps> = ({
  products,
  category,
  title,
  sortBy,
  sortOrder,
  onSort,
}) => {
  const handleSort = (column: ProductFilter['sortBy']) => {
    onSort(column);
  };

  if (products.length === 0) {
    return (
      <div>
        <div className="section-header">
          <h2 className="section-title">{title}</h2>
        </div>
        <div className="section-divider" />
        <div className="stock-table-wrapper">
          <div className="empty-state" role="status" aria-live="polite">
            <div className="empty-state-icon">◎</div>
            <p className="empty-state-text">Aucun produit trouvé</p>
            <p className="empty-state-sub">Modifiez vos critères de recherche</p>
          </div>
        </div>
      </div>
    );
  }

  const rupture = products.filter((p) => p.quantity === 0).length;
  const faible = products.filter((p) => p.quantity > 0 && p.quantity <= 5).length;
  const disponible = products.filter((p) => p.quantity > 5).length;

  return (
    <div>
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <span className="section-count">{products.length} article{products.length > 1 ? 's' : ''}</span>
        {rupture > 0 && (
          <span
            className="stock-status rupture"
            aria-label={`${rupture} en rupture`}
            title={`${rupture} en rupture`}
          >
            {rupture} rupture{rupture > 1 ? 's' : ''}
          </span>
        )}
        {faible > 0 && (
          <span
            className="stock-status faible"
            aria-label={`${faible} à stock faible`}
            title={`${faible} à stock faible`}
          >
            {faible} faible{faible > 1 ? 's' : ''}
          </span>
        )}
      </div>
      <div className="section-divider" />

      <div className="stock-table-wrapper">
        <table
          className="stock-table"
          role="grid"
          aria-label={`Inventaire ${title}`}
          aria-rowcount={products.length + 1}
        >
          <thead>
            <tr role="row">
              <th scope="col" className={`sortable${sortBy === 'name' ? ' sorted' : ''}`} onClick={() => handleSort('name')} aria-sort={sortBy === 'name' ? (sortOrder === 'asc' ? 'ascending' : 'descending') : 'none'}>
                Produit <SortIndicator column="name" sortBy={sortBy} sortOrder={sortOrder} />
              </th>
              <th scope="col">Catégorie</th>
              <th scope="col">Sous-catégorie</th>
              <th scope="col" className={`sortable${sortBy === 'quantity' ? ' sorted' : ''}`} onClick={() => handleSort('quantity')} aria-sort={sortBy === 'quantity' ? (sortOrder === 'asc' ? 'ascending' : 'descending') : 'none'}>
                Quantité <SortIndicator column="quantity" sortBy={sortBy} sortOrder={sortOrder} />
              </th>
              <th scope="col">Variants</th>
              <th scope="col" className={`sortable${sortBy === 'price' ? ' sorted' : ''}`} onClick={() => handleSort('price')} aria-sort={sortBy === 'price' ? (sortOrder === 'asc' ? 'ascending' : 'descending') : 'none'}>
                Prix <SortIndicator column="price" sortBy={sortBy} sortOrder={sortOrder} />
              </th>
              <th scope="col">Statut</th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => {
              const status = getStockStatus(product.quantity);
              const statusLabel = getStockLabel(status);
              return (
                <tr
                  key={product.id}
                  role="row"
                  aria-rowindex={index + 2}
                  data-product-id={product.id}
                  data-status={status}
                >
                  <td role="gridcell">
                    <div className="product-name">{product.name}</div>
                    <div className="product-desc">{product.description}</div>
                  </td>
                  <td role="gridcell">
                    <span className={`category-badge ${product.category}`} aria-label={`Catégorie: ${product.category}`}>
                      <CategoryIcon category={product.category} />
                      {product.category === 'parfum' ? 'Parfum' : 'Maroquinerie'}
                    </span>
                  </td>
                  <td role="gridcell" style={{ fontSize: '0.8rem', color: 'var(--hermes-taupe)' }}>
                    {product.subcategory}
                  </td>
                  <td role="gridcell" className="quantity-cell" aria-label={`Quantité: ${product.quantity}`}>
                    {product.quantity === 0 ? (
                      <span style={{ color: 'var(--status-out-text)', fontWeight: 600 }}>0</span>
                    ) : (
                      <span style={{ color: product.quantity <= 5 ? 'var(--status-low-text)' : 'var(--hermes-charcoal)' }}>
                        {product.quantity}
                      </span>
                    )}
                  </td>
                  <td role="gridcell" className="variants-cell">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '3px' }}>
                      {product.variants.map((v) => (
                        <span key={v} className="variant-tag" title={v}>
                          {v}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td role="gridcell" className="price-cell" aria-label={`Prix: ${formatPrice(product.price)}`}>
                    {formatPrice(product.price)}
                  </td>
                  <td role="gridcell">
                    <span
                      className={`stock-status ${status}`}
                      role="status"
                      aria-label={`Statut: ${statusLabel}`}
                    >
                      {statusLabel}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StockTable;
