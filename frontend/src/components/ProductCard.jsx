import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../slices/cartSlice';
import { formatCena } from '../utils/mockData';

const DRINK_ICONS = {
  'Viski': '🥃',
  'Pivo': '🍺',
  'Gazirani sokovi': '🥤',
  'Liker': '🍷',
  'Kafa': '☕',
  'Energetska pića': '⚡',
  'Sokovi': '🍊',
  'Votka': '🍸',
  'Sokovi u prahu': '🍋',
  'Šampanjac': '🥂',
  'Voda': '💧',
};

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const { userInfo } = useSelector((state) => state.auth);
  const isLoggedIn = () => !!userInfo;

  const icon = DRINK_ICONS[product.kategorija] || '🍶';
  const discountedPrice = product.akcija
    ? Math.round(product.cena * (1 - product.popust / 100))
    : product.cena;

  return (
    <div className="card-drink" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Image area */}
      <div style={{
        background: 'linear-gradient(135deg, #f8f5ef 0%, #ede8dc 100%)',
        height: 180,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        fontSize: 72,
        overflow: 'hidden',
      }}>
        {product.slika
          ? <img src={product.slika} alt={product.naziv} style={{ height: 150, width: 'auto', maxWidth: '90%', objectFit: 'contain' }} />
          : icon
        }
        {/* Badges */}
        <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', flexDirection: 'column', gap: 4 }}>
          {product.novo && <span className="badge-category badge-novo">Novo</span>}
          {product.akcija && <span className="badge-category badge-akcija">-{product.popust}%</span>}
        </div>
        <div style={{ position: 'absolute', top: 12, right: 12 }}>
          <span className={`badge-category ${product.tip === 'alkohol' ? 'badge-alkohol' : 'badge-bezalkohol'}`}>
            {product.kategorija}
          </span>
        </div>
      </div>

      {/* Content */}
      <div style={{ padding: '16px 20px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <h4 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 17,
          fontWeight: 700,
          margin: '0 0 4px',
          lineHeight: 1.3,
          color: 'var(--brand-text)'
        }}>
          {product.naziv}
        </h4>
        <p style={{ fontSize: 12, color: 'var(--brand-text-muted)', margin: '0 0 10px' }}>
          {product.zapremina}
        </p>
        <p style={{
          fontSize: 13,
          color: 'var(--brand-text-muted)',
          lineHeight: 1.6,
          flex: 1,
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          margin: '0 0 16px'
        }}>
          {product.opis}
        </p>

        {/* Price + actions */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
          <div>
            {product.akcija ? (
              <>
                <div style={{ fontSize: 12, textDecoration: 'line-through', color: 'var(--brand-text-muted)' }}>
                  {formatCena(product.cena)}
                </div>
                <div className="price-tag" style={{ color: 'var(--brand-danger)' }}>
                  {formatCena(discountedPrice)} <span className="currency">RSD</span>
                </div>
              </>
            ) : (
              <div className="price-tag">
                {formatCena(product.cena)} <span className="currency">RSD</span>
              </div>
            )}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Link to={`/proizvod/${product._id}`}>
              <button className="btn-outline" style={{ padding: '7px 14px', fontSize: 12 }}>
                Detalji
              </button>
            </Link>
            {isLoggedIn() && (
              <button
                className="btn-brand"
                style={{ padding: '7px 14px', fontSize: 12 }}
                onClick={() => dispatch(addToCart(product))}
                disabled={product.kolicina === 0}
              >
                {product.kolicina > 0 ? '+ Korpa' : 'Nema'}
              </button>
            )}
          </div>
        </div>

        {product.kolicina < 10 && product.kolicina > 0 && (
          <p style={{ fontSize: 11, color: '#e67e22', margin: '8px 0 0', fontWeight: 500 }}>
            ⚠ Ostalo samo {product.kolicina} kom
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;