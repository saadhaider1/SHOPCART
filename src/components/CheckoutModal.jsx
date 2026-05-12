import React, { useState } from 'react';
import { X, CheckCircle2, User, Truck, CreditCard, ShieldCheck, ChevronDown, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import { useEffect } from 'react';

const CheckoutModal = ({ isOpen, onClose, cart, total, onComplete, isGuest, setIsGuest, initialStep = 1 }) => {
  const [step, setStep] = useState(initialStep);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setStep(initialStep);
    }
  }, [isOpen, initialStep]);

  const handleCheckout = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsDone(true);
      onComplete();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="checkout-modal-overlay"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="checkout-modal-container"
          >
            <div className="checkout-modal-header">
              <h2>Finalize Order</h2>
              <button onClick={onClose} className="icon-btn">
                <X size={24} />
              </button>
            </div>

            <div className="checkout-modal-body">
              {!isDone ? (
                <div className="checkout-step-container">
                  <div className="pt-4">
                    {step === 1 && (
                      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                        <div>
                          <h3 className="text-xl font-bold mb-1">Account Information</h3>
                          <p className="text-text-muted text-sm font-medium">Choose how you'd like to proceed</p>
                        </div>
                        <div className="checkout-row">
                          <button 
                            onClick={() => setIsGuest(true)}
                            className={`method-card ${isGuest ? 'active' : ''}`}
                          >
                            <div className="method-icon"><User size={20} /></div>
                            <p className="method-name">Guest User</p>
                            {isGuest && <div className="active-check" />}
                          </button>
                          <button 
                            onClick={() => setIsGuest(false)}
                            className={`method-card ${!isGuest ? 'active' : ''}`}
                          >
                            <div className="method-icon"><ShieldCheck size={20} /></div>
                            <p className="method-name">Member</p>
                            {!isGuest && <div className="active-check" />}
                          </button>
                        </div>
                        <div className="checkout-field-group">
                          <label>Email Address</label>
                          <input type="email" placeholder="Email Address" className="checkout-field-input" />
                        </div>
                        <div className="checkout-footer-btns">
                           <button onClick={() => setStep(2)} className="checkout-btn-primary w-full">Continue to Shipping</button>
                        </div>
                      </motion.div>
                    )}

                    {step === 2 && (
                      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                        <div>
                          <h3 className="text-xl font-bold">Shipping Details</h3>
                        </div>
                        
                        <div className="space-y-4">
                          <div className="checkout-field-group">
                            <label>Country or region</label>
                            <div className="card-input-wrapper">
                              <select className="checkout-field-input appearance-none pr-10">
                                <option>United States</option>
                                <option>United Kingdom</option>
                                <option>Canada</option>
                              </select>
                              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                <ChevronDown size={18} className="text-gray-400" />
                              </div>
                            </div>
                          </div>

                          <div className="checkout-field-group">
                            <label>Address line 1</label>
                            <input placeholder="210 Townsend st." className="checkout-field-input" />
                          </div>

                          <div className="checkout-row">
                            <input placeholder="City" className="checkout-field-input" />
                            <input placeholder="State" className="checkout-field-input" />
                          </div>
                        </div>

                        <div className="checkout-footer-btns">
                          <button onClick={() => setStep(1)} className="checkout-btn-secondary">Go Back</button>
                          <button onClick={() => setStep(3)} className="checkout-btn-primary">Continue to Payment</button>
                        </div>
                      </motion.div>
                    )}

                    {step === 3 && (
                      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                        <div className="flex justify-between items-end">
                           <h3 className="text-xl font-bold">Payment</h3>
                           <span className="text-sm font-bold text-gray-400">Total: ${total.toFixed(2)}</span>
                        </div>

                        <div className="payment-method-grid">
                          <button className="method-card active">
                             <div className="method-icon"><CreditCard size={24} /></div>
                             <span className="method-name">Card</span>
                             <div className="active-check" />
                          </button>
                          <button className="method-card">
                             <div className="method-icon">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c7/Google_Pay_Logo_%282020%29.svg" className="h-5" alt="GPay" />
                             </div>
                             <span className="method-name">Google Pay</span>
                          </button>
                          <button className="method-card">
                             <div className="method-icon"><Building2 size={24} /></div>
                             <span className="method-name">Bank</span>
                          </button>
                        </div>

                        <div className="space-y-4">
                          <div className="checkout-field-group">
                            <label>Card number</label>
                            <div className="card-input-wrapper">
                              <input placeholder="1264 1234 1234 1234" className="checkout-field-input" />
                              <div className="provider-logos">
                                <div className="provider-badge badge-visa">VISA</div>
                                <div className="provider-badge badge-mc">MC</div>
                                <div className="provider-badge badge-stripe">stripe</div>
                              </div>
                            </div>
                          </div>

                          <div className="checkout-row">
                            <div className="checkout-field-group">
                              <label>Expiry</label>
                              <input placeholder="MM / YY" className="checkout-field-input" />
                            </div>
                            <div className="checkout-field-group">
                              <label>CVC</label>
                              <div className="card-input-wrapper">
                                <input placeholder="CVC" className="checkout-field-input" />
                                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                                  <CreditCard size={18} className="text-gray-300" />
                                </div>
                              </div>
                            </div>
                          </div>

                          <label className="checkout-checkbox-label">
                             <div className="custom-checkbox-ui">
                                <CheckCircle2 size={14} />
                             </div>
                             <span className="text-sm font-medium text-gray-600">Billing is same as shipping information</span>
                          </label>

                          <p className="text-[10px] text-gray-400 leading-relaxed">
                            By providing your card information, you allow Name Shop to change your card for future payments in accordance with their terms.
                          </p>
                        </div>

                        <div className="checkout-footer-btns">
                          <button onClick={() => setStep(2)} className="checkout-btn-secondary">Cancel</button>
                          <button 
                            onClick={handleCheckout} 
                            disabled={isProcessing}
                            className="checkout-btn-primary"
                          >
                            {isProcessing ? 'Processing...' : 'Save & Pay'}
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }} 
                  animate={{ opacity: 1, scale: 1 }} 
                  className="flex flex-col items-center justify-center py-16 space-y-8 text-center"
                >
                  <div className="w-32 h-32 bg-primary/20 text-black rounded-full flex items-center justify-center">
                    <CheckCircle2 size={80} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-4xl font-bold font-display mb-3">Order Confirmed!</h3>
                    <p className="text-text-muted text-lg max-w-md">Your premium audio gear is being prepared for shipment.</p>
                  </div>
                  <button onClick={onClose} className="btn-lime px-12 py-5 rounded-2xl">Return to Store</button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CheckoutModal;
