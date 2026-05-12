import React from 'react';
import { ShoppingCart, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product, onAddToCart }) => {
  const isOutOfStock = product.stock === 0;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="glass rounded-2xl overflow-hidden group"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4">
          <span className={`badge ${
            isOutOfStock ? 'badge-out-of-stock' : 
            product.stock < 10 ? 'badge-low-stock' : 'badge-stock'
          }`}>
            {isOutOfStock ? 'Out of Stock' : `${product.stock} in stock`}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold font-display">{product.name}</h3>
          <span className="text-primary font-bold text-lg">${product.price.toFixed(2)}</span>
        </div>
        <p className="text-text-muted text-sm mb-6 line-clamp-2">{product.description}</p>
        
        <button
          onClick={() => onAddToCart(product)}
          disabled={isOutOfStock}
          className={`w-full py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
            isOutOfStock 
              ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
              : 'bg-primary hover:bg-primary-hover text-white'
          }`}
        >
          {isOutOfStock ? (
            'Unavailable'
          ) : (
            <>
              <Plus size={20} />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
