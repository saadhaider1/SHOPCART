import React, { useState } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { coupons } from '../data/products';

const CartDrawer = ({ isOpen, onClose, cart, updateQuantity, removeFromCart, onCheckout, appliedCoupon, setAppliedCoupon }) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = appliedCoupon ? subtotal * appliedCoupon.discount : 0;
  const total = subtotal - discount;

  const handleApplyCoupon = () => {
    const coupon = coupons.find(c => c.code.toUpperCase() === couponInput.toUpperCase());
    if (coupon) {
      setAppliedCoupon(coupon);
      setCouponError('');
      setCouponInput('');
    } else {
      setCouponError('Invalid coupon code');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 cart-overlay z-100"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full cart-drawer z-110"
          >
            <div className="drawer-header">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
                  <ShoppingBag size={24} />
                </div>
                <div>
                  <h2 className="text-2xl font-black font-display tracking-tight">Your Cart</h2>
                  <p className="text-[10px] font-black uppercase tracking-widest text-text-muted">{cart.length} ITEMS ADDED</p>
                </div>
              </div>
              <button onClick={onClose} className="icon-btn">
                <X size={24} />
              </button>
            </div>

            <div className="drawer-content">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-20">
                  <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-6 text-gray-200">
                    <ShoppingBag size={48} strokeWidth={1} />
                  </div>
                  <h3 className="text-xl font-black mb-2">Your cart is empty</h3>
                  <p className="text-sm text-text-muted mb-8 max-w-[200px]">Looks like you haven't added anything to your cart yet.</p>
                  <button onClick={onClose} className="btn-lime">Start Shopping</button>
                </div>
              ) : (
                <div className="space-y-8">
                  {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-image">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="cart-item-info">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-base leading-tight pr-4">{item.name}</h4>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-300 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                        <p className="text-xs font-bold text-text-muted mb-4">Premium Category</p>
                        <div className="flex justify-between items-center">
                          <div className="quantity-control">
                            <button 
                              onClick={() => updateQuantity(item.id, -1)}
                              className="quantity-btn"
                            >
                              <Minus size={14} />
                            </button>
                            <span className="w-8 text-center font-black text-sm">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.id, 1)}
                              className="quantity-btn"
                            >
                              <Plus size={14} />
                            </button>
                          </div>
                          <p className="font-black text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="drawer-footer">
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm font-bold text-text-muted">
                    <span>Subtotal</span>
                    <span className="text-text-main">${subtotal.toFixed(2)}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-sm font-bold text-primary">
                      <span className="flex items-center gap-2">
                        Promo ({appliedCoupon.code})
                        <button onClick={() => setAppliedCoupon(null)} className="text-red-400 hover:text-red-600"><X size={14} /></button>
                      </span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-3xl font-black pt-5 border-t border-gray-200">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Promo Code"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value)}
                      className="flex-1 bg-white border-2 border-gray-100 rounded-2xl px-5 py-3 focus:outline-none focus:border-primary transition-colors font-bold text-sm"
                    />
                    <button 
                      onClick={handleApplyCoupon}
                      className="bg-text-main text-white px-6 py-3 rounded-2xl font-black text-sm hover:opacity-90 active:scale-95 transition-all"
                    >
                      Apply
                    </button>
                  </div>
                  {couponError && <p className="text-red-500 text-[10px] font-black px-2">{couponError}</p>}
                </div>

                <div className="flex flex-col gap-4 mt-6">
                  <button 
                    onClick={onCheckout}
                    className="w-full btn-lime py-5 rounded-[1.5rem] justify-center text-lg shadow-2xl shadow-primary/20"
                  >
                    Checkout
                    <ArrowRight size={22} strokeWidth={3} />
                  </button>
                  <button className="flex items-center justify-center gap-2 text-sm font-bold text-text-muted hover:text-primary transition-colors py-2 bg-transparent border-none cursor-pointer">
                    <Truck size={18} />
                    View Order History
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
