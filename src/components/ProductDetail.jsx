import React, { useState } from 'react';
import { Star, Truck, RefreshCw, ChevronLeft, Minus, Plus, ShoppingBag, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductDetail = ({ product, onBack, onAddToCart, onBuyNow, isLoggedIn }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('black');

  const colors = [
    { name: 'Red', hex: '#ff5a5f' },
    { name: 'Black', hex: '#231f20' },
    { name: 'Silver', hex: '#d1d5db' },
    { name: 'Blue', hex: '#1e3a8a' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="product-detail-container"
    >
      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <button onClick={onBack} className="back-btn">
          <ChevronLeft size={18} />
          Back to Results
        </button>
        <div className="breadcrumb-path">
          <span>Electronics</span> / <span>Audio</span> / <span>{product.category}</span> / <span className="active">{product.name}</span>
        </div>
      </div>

      <div className="product-detail-grid">
        {/* Image Gallery */}
        <div className="product-gallery">
          <div className="main-image-wrapper">
            <img src={product.image} alt={product.name} className="main-detail-image" />
          </div>
          <div className="thumbnail-list">
             {[1, 2, 3, 4].map(i => (
               <div key={i} className={`thumbnail-item ${i === 1 ? 'active' : ''}`}>
                 <img src={product.image} alt="thumbnail" />
               </div>
             ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="product-info-panel">
          <h1 className="detail-title">{product.name}</h1>
          <p className="detail-desc">{product.description}</p>
          
          <div className="detail-rating">
            <div className="stars">
              {[1, 2, 3, 4, 5].map(s => (
                <Star key={s} size={16} fill={s <= Math.floor(product.rating) ? "#fbbf24" : "none"} stroke="#fbbf24" strokeWidth={2.5} />
              ))}
            </div>
            <span className="count">({product.reviews} reviews)</span>
          </div>

          <div className="detail-price-section">
            <h2 className="detail-price">${product.price.toFixed(2)} or $99.99/month</h2>
            <p className="price-subtext">Suggested payments with 6 months special financing.</p>
          </div>

          <div className="detail-divider" />

          {/* Color Selection */}
          <div className="detail-options">
            <h3 className="option-label">Choose a Color</h3>
            <div className="color-swatches">
              {colors.map(color => (
                <button 
                  key={color.name}
                  onClick={() => setSelectedColor(color.name)}
                  className={`color-swatch ${selectedColor === color.name ? 'active' : ''}`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="detail-actions">
            <div className="detail-quantity-control">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}><Minus size={18} /></button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}><Plus size={18} /></button>
            </div>
            <div className="delivery-timer">
              <p className="timer-text">Only <span>12 items</span> left! <br/>Don't miss it</p>
            </div>
          </div>

          <div className="detail-main-btns">
            <button 
              onClick={() => onBuyNow({ ...product, quantity })}
              className={`buy-now-btn ${!isLoggedIn ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={!isLoggedIn}
              title={!isLoggedIn ? "Please sign in to buy instantly" : ""}
            >
              {isLoggedIn ? 'Buy Now' : 'Sign in to Buy'}
            </button>
            <button 
              onClick={() => onAddToCart({ ...product, quantity })}
              className="add-to-cart-btn"
            >
              Add to Cart
            </button>
          </div>

          {/* Delivery Info */}
          <div className="delivery-card">
            <div className="delivery-item">
              <div className="delivery-icon"><Truck size={20} /></div>
              <div className="delivery-text">
                <p className="title">Free Delivery</p>
                <button className="link">Enter your Postal code for Delivery Availability</button>
              </div>
            </div>
            <div className="delivery-divider" />
            <div className="delivery-item">
              <div className="delivery-icon"><RefreshCw size={20} /></div>
              <div className="delivery-text">
                <p className="title">Return Delivery</p>
                <p className="desc">Free 30days Delivery Returns. <button className="link">Details</button></p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductDetail;
