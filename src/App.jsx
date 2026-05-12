import React, { useState } from 'react';
// Triggering rebuild
import { ShoppingBag, Search, Heart, User, ChevronDown, Phone, Star, MapPin, ArrowRight, Truck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from './hooks/useCart';
import { products as staticProducts } from './data/products';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import ProductDetail from './components/ProductDetail';
import AuthView from './components/AuthView';
import Footer from './components/Footer';
import { supabase } from './supabaseClient';
import { useEffect } from 'react';

function App() {
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart, total, appliedCoupon, setAppliedCoupon } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isGuest, setIsGuest] = useState(true);

  // Database State
  const [dbProducts, setDbProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Navigation State
  const [activePage, setActivePage] = useState('home'); // 'home', 'products', 'product-detail', 'auth'
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [checkoutInitialStep, setCheckoutInitialStep] = useState(1);

  useEffect(() => {
    // Check for error fragments in URL (e.g. expired links)
    if (window.location.hash.includes('error=')) {
      console.error('Auth error detected in URL, redirecting...');
      window.history.replaceState(null, '', window.location.pathname);
    }

    fetchProducts();

    // Check current session
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setIsLoggedIn(!!session);
    });

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setIsLoggedIn(!!session);
      if (session) setActivePage('home');
    });

    return () => subscription.unsubscribe();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*');
      
      if (error) throw error;
      
      if (data && data.length > 0) {
        setDbProducts(data);
      } else {
        // Fallback to static products if DB is empty
        setDbProducts(staticProducts);
      }
    } catch (error) {
      console.error('Error fetching products:', error.message);
      setDbProducts(staticProducts); // Fallback
    } finally {
      setIsLoading(false);
    }
  };

  const displayProducts = dbProducts;

  // Filter & Sort State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('newest'); 
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isWhatsNewOpen, setIsWhatsNewOpen] = useState(false);

  const categories = ['All', 'Headphones', 'Earbuds'];
  const filters = [
    "Headphone Type", "Price", "Review", "Color", "Material", "Offer", "All Filters"
  ];

  // Filtering Logic
  const filteredProducts = displayProducts
    .filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return b.id - a.id; 
    });

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setIsAccountOpen(false);
  };

  const openAuth = (mode) => {
    setAuthMode(mode);
    setActivePage('auth');
    setIsAccountOpen(false);
  };


  return (
    <div className="shop-app">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Phone size={14} />
            <span>+001234567890</span>
          </div>
        </div>
        <div className="flex-1 text-center font-bold tracking-wide">
          Get 50% Off on Selected Items | <button onClick={() => setActivePage('products')} className="text-white underline ml-1 hover:text-white/80 transition-colors bg-transparent border-none p-0 cursor-pointer">Shop Now</button>
        </div>
        <div className="top-bar-links">
          <div className="flex items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity">
            <span>Eng</span>
            <ChevronDown size={14} />
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:opacity-80 transition-opacity">
            <span>Location</span>
            <ChevronDown size={14} />
          </div>
        </div>
      </div>

      {/* Navbar */}
      <nav className="navbar">
        <button onClick={() => setActivePage('home')} className="nav-logo bg-transparent border-none cursor-pointer">
          <div className="bg-primary p-2.5 rounded-[1rem] text-white shadow-xl shadow-primary/30">
            <ShoppingBag size={26} strokeWidth={2.5} />
          </div>
          <span className="tracking-tighter">Shopcart</span>
        </button>

        <div className="nav-links">
          <div 
            className="relative" 
            onMouseEnter={() => setIsCategoryOpen(true)} 
            onMouseLeave={() => setIsCategoryOpen(false)}
          >
            <button className={`nav-link ${isCategoryOpen ? 'text-primary' : ''}`}>
              Categories <ChevronDown size={18} className={`transition-transform duration-300 ${isCategoryOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {isCategoryOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  className="absolute top-full left-0 mt-3 category-dropdown z-[100]"
                >
                  <div className="category-header">
                    <p>Browse Collection</p>
                  </div>
                  <div className="space-y-1">
                    {categories.map(cat => (
                      <button 
                        key={cat} 
                        onClick={() => {
                          setSelectedCategory(cat);
                          setActivePage('products');
                          setIsCategoryOpen(false);
                        }}
                        className={`category-option ${selectedCategory === cat ? 'active' : ''}`}
                      >
                        <span>{cat}</span>
                        {selectedCategory === cat ? (
                          <div className="w-1.5 h-1.5 rounded-full bg-white" />
                        ) : (
                          <div className="w-1.5 h-1.5 rounded-full bg-transparent transition-colors" />
                        )}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div 
            className="relative" 
            onMouseEnter={() => setIsWhatsNewOpen(true)} 
            onMouseLeave={() => setIsWhatsNewOpen(false)}
          >
            <button className={`nav-link ${isWhatsNewOpen ? 'text-primary' : ''}`}>
              What's New <ChevronDown size={18} className={`transition-transform duration-300 ${isWhatsNewOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {isWhatsNewOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  className="absolute top-full left-0 mt-3 category-dropdown z-[100]"
                >
                  <div className="category-header">
                    <p>Exclusive Modules</p>
                  </div>
                  <div className="space-y-1">
                    <button 
                      onClick={() => {
                        setSortBy('price-low'); // Show deals (simulated)
                        setActivePage('products');
                        setIsWhatsNewOpen(false);
                      }}
                      className="category-option"
                    >
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-600 flex items-center justify-center">
                            <Star size={18} fill="currentColor" />
                         </div>
                         <span>Flash Deals</span>
                      </div>
                    </button>
                    <button 
                      onClick={() => {
                        setActivePage('home');
                        setIsWhatsNewOpen(false);
                        window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                      }}
                      className="category-option"
                    >
                      <div className="flex items-center gap-3">
                         <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 flex items-center justify-center">
                            <Truck size={18} />
                         </div>
                         <span>Free Delivery</span>
                      </div>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="search-container">
          <input 
            type="text" 
            placeholder="Search Product" 
            className="search-input" 
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              if (e.target.value) setActivePage('products');
            }}
          />
          <Search size={20} className="search-icon" />
        </div>

        <div className="nav-actions">
          <div 
            className="relative"
            onMouseEnter={() => setIsAccountOpen(true)}
            onMouseLeave={() => setIsAccountOpen(false)}
          >
            <button className="nav-action-btn group">
              <User size={22} className={`${(isAccountOpen || isLoggedIn) ? 'text-primary' : 'group-hover:text-primary'} transition-colors`} />
              <span className="font-bold">{isLoggedIn ? (user?.user_metadata?.full_name || 'Hi, User') : 'Account'}</span>
            </button>

            <AnimatePresence>
              {isAccountOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 15, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 15, scale: 0.95 }}
                  className="absolute top-full right-0 mt-3 account-dropdown z-[100]"
                >
                   {!isLoggedIn ? (
                     <>
                       <button onClick={() => openAuth('login')} className="btn-signin">Sign In</button>
                       <button onClick={() => openAuth('signup')} className="btn-signup">Create Account</button>
                     </>
                   ) : (
                     <>
                        <div className="px-2 mb-2">
                          <p className="text-xs font-black text-gray-400 uppercase tracking-widest">My Account</p>
                        </div>
                        <button onClick={handleLogout} className="btn-signup w-full">Sign Out</button>
                     </>
                   )}
                   <div className="account-links">
                      <a href="#" className="account-link">Profile Settings</a>
                      <a href="#" className="account-link">Help Center</a>
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button onClick={() => setIsCartOpen(true)} className="nav-action-btn relative group">
            <ShoppingBag size={22} className="group-hover:text-primary transition-colors" />
            <span className="font-bold">Cart</span>
            {cart.length > 0 && (
              <span className="absolute -top-1.5 -left-2.5 bg-primary text-white text-[11px] w-6 h-6 rounded-full flex items-center justify-center font-black border-2 border-white shadow-lg">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* Conditional Page Rendering */}
      <AnimatePresence mode="wait">
        {activePage === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            {/* Hero Section */}
            <section className="hero-section">
              <div className="hero-content">
                <h1 className="font-display">Grab Upto 50% Off On Selected Headphone</h1>
                <button onClick={() => setActivePage('products')} className="btn-primary">Buy Now</button>
              </div>
              <img 
                src="/hero.png" 
                alt="Premium Headphones" 
                className="hero-image"
              />
            </section>

            {/* Featured Section or Promo */}
            <div className="py-20 text-center">
              <h2 className="text-4xl font-black mb-4">Elevate Your Audio Experience</h2>
              <p className="text-text-muted max-w-2xl mx-auto mb-10">Discover our curated collection of premium headphones and earbuds, designed for comfort and superior sound quality.</p>
              <button onClick={() => setActivePage('products')} className="btn-lime mx-auto">Explore Products <ArrowRight size={20} /></button>
            </div>
          </motion.div>
        )}

        {activePage === 'products' && (
          <motion.div
            key="products"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            {/* Filters Section */}
            <div className="filters-section">
              <div className="filter-group">
                {filters.map((f, i) => (
                  <button key={i} className="filter-btn">
                    {f} {f !== "All Filters" && <ChevronDown size={14} />}
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold">Sort by</span>
                <select 
                  className="filter-btn appearance-none bg-no-repeat bg-right pr-10" 
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'%3E%3C/path%3E%3C/svg%3E")`, backgroundPosition: 'right 0.75rem center' }}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Main Content */}
            <main className="main-content">
              <div className="flex justify-between items-center mb-8">
                <h2 className="section-title m-0">
                  {selectedCategory === 'All' ? 'Headphones For You!' : `${selectedCategory} for You!`}
                </h2>
                <span className="text-sm font-bold text-text-muted">{filteredProducts.length} results</span>
              </div>
              
              {isLoading ? (
                <div className="flex items-center justify-center py-20">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                </div>
              ) : (
                <>
                  <div className="products-grid">
                    <AnimatePresence mode='popLayout'>
                      {filteredProducts.map((product) => (
                      <motion.div 
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        key={product.id}
                        whileHover={{ y: -5 }}
                        className="product-card"
                        onClick={() => {
                          setSelectedProduct(product);
                          setActivePage('product-detail');
                          window.scrollTo(0, 0);
                        }}
                      >
                        <button className="wishlist-btn" onClick={(e) => e.stopPropagation()}>
                          <Heart size={20} />
                        </button>
                        
                        <div className="product-image-container">
                          <img src={product.image} alt={product.name} />
                        </div>

                        <div className="product-info">
                          <div className="product-info-header">
                            <h3 className="product-title">{product.name}</h3>
                            <div className="product-price">
                              <span>$</span>{product.price.toFixed(2).split('.')[0]}<span>.{product.price.toFixed(2).split('.')[1]}</span>
                            </div>
                          </div>
                          <p className="product-desc">{product.description}</p>
                          
                          <div className="rating-container">
                            <div className="rating-stars">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star key={s} size={14} fill={s <= Math.floor(product.rating) ? "currentColor" : "none"} strokeWidth={2} />
                              ))}
                            </div>
                            <span className="rating-count">({product.reviews})</span>
                          </div>

                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              addToCart(product);
                            }}
                            className="btn-outline"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
                {filteredProducts.length === 0 && (
                  <div className="py-20 text-center">
                    <h3 className="text-2xl font-bold text-gray-300">No products found matching your search.</h3>
                  </div>
                )}
              </>
            )}
            </main>
          </motion.div>
        )}

        {activePage === 'product-detail' && selectedProduct && (
          <ProductDetail 
            product={selectedProduct} 
            isLoggedIn={isLoggedIn}
            onBack={() => setActivePage('products')}
            onAddToCart={(p) => {
              addToCart(p);
              setIsCartOpen(true);
            }}
            onBuyNow={(p) => {
              addToCart(p);
              setCheckoutInitialStep(3);
              setIsCheckoutOpen(true);
            }}
          />
        )}

        {activePage === 'auth' && (
          <AuthView 
            mode={authMode} 
            onSuccess={() => setActivePage('home')} 
            onBack={() => setActivePage('home')} 
          />
        )}
      </AnimatePresence>

      <Footer />

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        cart={cart}
        updateQuantity={updateQuantity}
        removeFromCart={removeFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setCheckoutInitialStep(1);
          setIsCheckoutOpen(true);
        }}
        appliedCoupon={appliedCoupon}
        setAppliedCoupon={setAppliedCoupon}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen} 
        onClose={() => setIsCheckoutOpen(false)}
        cart={cart}
        total={total}
        onComplete={() => {
          clearCart();
          setIsCheckoutOpen(false);
          setActivePage('home');
        }}
        isGuest={isGuest}
        setIsGuest={setIsGuest}
        initialStep={checkoutInitialStep}
      />
    </div>
  );
}

export default App;
