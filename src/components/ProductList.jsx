import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import ProductCard from './ProductCard';
import { products } from '../data/products';
import './ProductList.css';

const ALL = 'Todos';
const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function ProductList({ onAddToCart, onBuyNow }) {
  const [category, setCategory] = useState(ALL);
  const [query, setQuery] = useState('');
  const categories = useMemo(() => [ALL, ...new Set(products.map((p) => p.category))], []);

  const visible = products.filter(
    (p) => (category === ALL || p.category === category) && normalize(p.name).includes(normalize(query.trim()))
  );

  return (
    <section id="products" className="products container" aria-labelledby="products-title">
      <div className="products-head">
        <h2 id="products-title" className="section-title">Nuestros productos</h2>
        <div className="products-tools">
          <div className="chips" role="group" aria-label="Filtrar por categoría">
            {categories.map((c) => (
              <button key={c} type="button" className={`chip${c === category ? ' is-active' : ''}`}
                      aria-pressed={c === category} onClick={() => setCategory(c)}>
                {c}
              </button>
            ))}
          </div>
          <label className="search">
            <Search size={18} aria-hidden="true" />
            <span className="sr-only">Buscar producto</span>
            <input type="search" placeholder="Buscar producto" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>
      </div>

      <p className="results" aria-live="polite">
        {visible.length} {visible.length === 1 ? 'producto' : 'productos'}
      </p>

      {visible.length > 0 ? (
        <div className="grid-products">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} onBuyNow={onBuyNow} />
          ))}
        </div>
      ) : (
        <div className="no-results">
          <p>No encontramos «{query}». Prueba con otro nombre o revisa otra categoría.</p>
          <button type="button" className="btn btn-secondary" onClick={() => { setQuery(''); setCategory(ALL); }}>
            Ver todos los productos
          </button>
        </div>
      )}
    </section>
  );
}
