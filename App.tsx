
import React, { useState, useEffect, useMemo } from 'react';
import Header from './components/Header';
import ProductCard from './components/ProductCard';
import AiAssistant from './components/AiAssistant';
import CartDrawer from './components/CartDrawer';
import LocationModal from './components/LocationModal';
import OrderSuccessModal from './components/OrderSuccessModal';
import LoginModal from './components/LoginModal';
import { CATEGORIES, PRODUCTS } from './constants';
import { Product, CartItem, UserLocation } from './types';
import { Zap, Clock, ShieldCheck, Tag, History, Heart } from 'lucide-react';

const RECENTLY_VIEWED_KEY = 'minutemart_recently_viewed';
const LOCATION_KEY = 'minutemart_user_location';
const WISHLIST_KEY = 'minutemart_wishlist';
const AUTH_KEY = 'minutemart_auth_user';

const App: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [user, setUser] = useState<{ phone: string } | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [location, setLocation] = useState<UserLocation>({ address: "Gurugram, Haryana" });
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);

  // Initial loads
  useEffect(() => {
    // History
    const savedHistory = localStorage.getItem(RECENTLY_VIEWED_KEY);
    if (savedHistory) {
      try {
        setRecentlyViewedIds(JSON.parse(savedHistory));
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }

    // Location
    const savedLocation = localStorage.getItem(LOCATION_KEY);
    if (savedLocation) {
      try {
        setLocation(JSON.parse(savedLocation));
      } catch (e) {
        console.error("Failed to parse location", e);
      }
    }

    // Wishlist
    const savedWishlist = localStorage.getItem(WISHLIST_KEY);
    if (savedWishlist) {
      try {
        setWishlistIds(JSON.parse(savedWishlist));
      } catch (e) {
        console.error("Failed to parse wishlist", e);
      }
    }

    // Auth
    const savedUser = localStorage.getItem(AUTH_KEY);
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Failed to parse user auth", e);
      }
    }
  }, []);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter(p => {
      const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           p.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory ? p.category === activeCategory : true;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, activeCategory]);

  const recentlyViewedProducts = useMemo(() => {
    return recentlyViewedIds
      .map(id => PRODUCTS.find(p => p.id === id))
      .filter((p): p is Product => !!p);
  }, [recentlyViewedIds]);

  const wishlistProducts = useMemo(() => {
    return wishlistIds
      .map(id => PRODUCTS.find(p => p.id === id))
      .filter((p): p is Product => !!p);
  }, [wishlistIds]);

  const addToRecentlyViewed = (product: Product) => {
    setRecentlyViewedIds(prev => {
      const newIds = [product.id, ...prev.filter(id => id !== product.id)].slice(0, 6);
      localStorage.setItem(RECENTLY_VIEWED_KEY, JSON.stringify(newIds));
      return newIds;
    });
  };

  const toggleWishlist = (productId: string) => {
    setWishlistIds(prev => {
      const isAlreadyIn = prev.includes(productId);
      const newIds = isAlreadyIn 
        ? prev.filter(id => id !== productId) 
        : [productId, ...prev];
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(newIds));
      return newIds;
    });
  };

  const handleSaveLocation = (newLocation: UserLocation) => {
    setLocation(newLocation);
    localStorage.setItem(LOCATION_KEY, JSON.stringify(newLocation));
  };

  const handleLoginSuccess = (phone: string) => {
    const newUser = { phone };
    setUser(newUser);
    localStorage.setItem(AUTH_KEY, JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_KEY);
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    addToRecentlyViewed(product);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing && existing.quantity > 1) {
        return prev.map(item => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item);
      }
      return prev.filter(item => item.id !== productId);
    });
  };

  const updateCartQuantity = (id: string, delta: number) => {
    if (delta === 1) {
      const prod = PRODUCTS.find(p => p.id === id);
      if (prod) addToCart(prod);
    } else {
      removeFromCart(id);
    }
  };

  const handleCheckout = () => {
    if (!user) {
      setIsLoginModalOpen(true);
      return;
    }
    setIsCartOpen(false);
    setIsSuccessModalOpen(true);
    setCart([]);
  };

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);

  return (
    <div className="min-h-screen pb-20 sm:pb-0 bg-yellow-50/50">
      <Header 
        onSearch={setSearchTerm} 
        onCategorySelect={setActiveCategory}
        cartCount={cartCount} 
        onOpenCart={() => setIsCartOpen(true)}
        location={location.address}
        onLocationClick={() => setIsLocationModalOpen(true)}
        isLoggedIn={!!user}
        onLoginClick={() => setIsLoginModalOpen(true)}
        onLogout={handleLogout}
      />

      <main className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
        
        {/* Banner Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          <div className="bg-orange-50 rounded-[32px] p-8 border border-orange-100 flex items-center justify-between group overflow-hidden relative">
            <div className="relative z-10">
              <span className="bg-orange-500 text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">Flash Sale</span>
              <h2 className="text-3xl font-black text-gray-900 leading-tight">Up to 50% Off<br/>On Fresh Veggies</h2>
              <button className="mt-6 bg-gray-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-black transition-all">Shop Now</button>
            </div>
            <img 
              src="https://picsum.photos/seed/promo1/400/400" 
              className="w-48 h-48 object-cover rounded-2xl group-hover:scale-110 transition-transform duration-700"
              alt="Promotion"
            />
          </div>
          <div className="bg-green-50 rounded-[32px] p-8 border border-green-100 flex items-center justify-between group overflow-hidden relative">
            <div className="relative z-10">
              <span className="bg-green-600 text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">Exclusive</span>
              <h2 className="text-3xl font-black text-gray-900 leading-tight">Daily Dairy<br/>Essentials</h2>
              <button className="mt-6 bg-gray-900 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-black transition-all">View All</button>
            </div>
            <img 
              src="https://picsum.photos/seed/promo2/400/400" 
              className="w-48 h-48 object-cover rounded-2xl group-hover:scale-110 transition-transform duration-700"
              alt="Promotion"
            />
          </div>
        </div>

        {/* Features Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            { icon: <Clock className="text-green-600" />, title: "10 Min Delivery", desc: "Superfast shipping" },
            { icon: <Zap className="text-yellow-500" />, title: "Live Tracking", desc: "Real-time updates" },
            { icon: <ShieldCheck className="text-blue-500" />, title: "Quality Check", desc: "Premium products" },
            { icon: <Tag className="text-red-500" />, title: "Best Prices", desc: "Cheaper than market" },
          ].map((feat, i) => (
            <div key={i} className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl flex items-center gap-3 border border-yellow-100">
              <div className="p-2 bg-yellow-50 rounded-xl">{feat.icon}</div>
              <div>
                <h4 className="font-bold text-xs sm:text-sm">{feat.title}</h4>
                <p className="text-[10px] text-gray-500 font-medium">{feat.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* AI Shopping Assistant Section */}
        <AiAssistant onAddToCart={addToCart} />

        {/* Recently Viewed Section */}
        {recentlyViewedProducts.length > 0 && (
          <section className="mb-12 animate-in fade-in duration-700">
            <div className="flex items-center gap-2 mb-6">
              <History className="w-5 h-5 text-yellow-600" />
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">Recently Viewed</h2>
            </div>
            <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 custom-scrollbar snap-x">
              {recentlyViewedProducts.map(product => {
                const cartItem = cart.find(item => item.id === product.id);
                return (
                  <div key={product.id} className="min-w-[160px] sm:min-w-[200px] snap-start">
                    <ProductCard 
                      product={product} 
                      quantity={cartItem?.quantity || 0}
                      isWishlisted={wishlistIds.includes(product.id)}
                      onAdd={addToCart}
                      onRemove={removeFromCart}
                      onView={addToRecentlyViewed}
                      onToggleWishlist={toggleWishlist}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* My Wishlist Section */}
        {wishlistProducts.length > 0 && (
          <section className="mb-12 animate-in fade-in duration-700">
            <div className="flex items-center gap-2 mb-6">
              <Heart className="w-5 h-5 text-red-500 fill-red-500" />
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">My Wishlist</h2>
            </div>
            <div className="flex gap-4 sm:gap-6 overflow-x-auto pb-4 custom-scrollbar snap-x">
              {wishlistProducts.map(product => {
                const cartItem = cart.find(item => item.id === product.id);
                return (
                  <div key={product.id} className="min-w-[160px] sm:min-w-[200px] snap-start">
                    <ProductCard 
                      product={product} 
                      quantity={cartItem?.quantity || 0}
                      isWishlisted={true}
                      onAdd={addToCart}
                      onRemove={removeFromCart}
                      onView={addToRecentlyViewed}
                      onToggleWishlist={toggleWishlist}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Categories Grid */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">Shop by Categories</h2>
            <button className="text-green-700 font-bold text-sm hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3 sm:gap-6">
            {CATEGORIES.map(category => (
              <button 
                key={category.id} 
                onClick={() => setActiveCategory(activeCategory === category.id ? null : category.id)}
                className={`flex flex-col items-center group transition-all p-2 rounded-2xl ${activeCategory === category.id ? 'bg-yellow-200/50 ring-2 ring-yellow-400' : 'hover:bg-yellow-100/40'}`}
              >
                <div className="aspect-square w-full rounded-2xl overflow-hidden bg-white border border-yellow-100 mb-2 group-hover:shadow-md transition-shadow flex items-center justify-center p-2">
                  <img src={category.image} alt={category.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform" />
                </div>
                <span className={`text-[10px] sm:text-xs font-bold text-center leading-tight line-clamp-2 ${activeCategory === category.id ? 'text-black' : 'text-gray-600'}`}>
                  {category.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Product Listing */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl sm:text-2xl font-black tracking-tight">
              {searchTerm ? `Search results for "${searchTerm}"` : activeCategory ? `Category: ${CATEGORIES.find(c => c.id === activeCategory)?.name}` : 'Must-have Items'}
            </h2>
            <span className="text-xs font-bold text-gray-400">{filteredProducts.length} Items</span>
          </div>
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
              {filteredProducts.map(product => {
                const cartItem = cart.find(item => item.id === product.id);
                return (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    quantity={cartItem?.quantity || 0}
                    isWishlisted={wishlistIds.includes(product.id)}
                    onAdd={addToCart}
                    onRemove={removeFromCart}
                    onView={addToRecentlyViewed}
                    onToggleWishlist={toggleWishlist}
                  />
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-white/50 backdrop-blur-sm rounded-[40px] border border-dashed border-yellow-300">
              <p className="text-gray-400 font-bold text-lg">No products found for this query.</p>
              <button 
                onClick={() => {setSearchTerm(''); setActiveCategory(null);}}
                className="mt-4 text-green-700 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Footer Mobile Call-to-action */}
      {cartCount > 0 && !isCartOpen && (
        <div className="fixed bottom-4 left-4 right-4 sm:hidden z-40">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-green-700 text-white flex items-center justify-between p-4 rounded-2xl font-black shadow-2xl animate-in slide-in-from-bottom-4"
          >
            <div className="flex flex-col items-start leading-none">
              <span className="text-[10px] font-bold opacity-80 uppercase tracking-widest mb-1">{cartCount} {cartCount === 1 ? 'Item' : 'Items'}</span>
              <span className="text-lg">View Cart</span>
            </div>
            <div className="h-10 w-px bg-white/20 mx-4" />
            <span className="text-lg">₹{cart.reduce((acc, i) => acc + (i.price * i.quantity), 0)}</span>
          </button>
        </div>
      )}

      {/* Modals & Overlays */}
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateCartQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      <LocationModal
        isOpen={isLocationModalOpen}
        onClose={() => setIsLocationModalOpen(false)}
        currentLocation={location}
        onSave={handleSaveLocation}
      />

      <OrderSuccessModal 
        isOpen={isSuccessModalOpen}
        onClose={() => setIsSuccessModalOpen(false)}
      />

      <LoginModal 
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />
      
      {/* Simple Footer */}
      <footer className="bg-yellow-100/50 border-t border-yellow-200 py-12 px-4 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
             <span className="text-2xl font-black tracking-tighter">MINUTEMART</span>
             <p className="text-gray-600 text-sm mt-4">India's fastest grocery delivery app. Get your daily essentials in 10 minutes.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="text-gray-500 text-sm space-y-2">
              <li className="hover:text-black cursor-pointer">Help Center</li>
              <li className="hover:text-black cursor-pointer">Returns Policy</li>
              <li className="hover:text-black cursor-pointer">Terms of Use</li>
              <li className="hover:text-black cursor-pointer">Security</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="text-gray-500 text-sm space-y-2">
              <li className="hover:text-black cursor-pointer">About Us</li>
              <li className="hover:text-black cursor-pointer">Careers</li>
              <li className="hover:text-black cursor-pointer">Blog</li>
              <li className="hover:text-black cursor-pointer">Press</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Download App</h4>
            <div className="flex flex-col gap-2">
              <div className="bg-black text-white px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer border border-gray-800 hover:bg-gray-900">
                <div className="w-5 h-5 bg-white rounded-sm" />
                <div className="text-[10px] leading-tight">Download on the <br/><span className="text-sm font-bold">App Store</span></div>
              </div>
              <div className="bg-black text-white px-4 py-2 rounded-xl flex items-center gap-2 cursor-pointer border border-gray-800 hover:bg-gray-900">
                 <div className="w-5 h-5 bg-white rounded-sm" />
                <div className="text-[10px] leading-tight">GET IT ON <br/><span className="text-sm font-bold">Google Play</span></div>
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-yellow-200 mt-12 pt-8 text-center text-gray-400 text-xs">
          © 2024 MinuteMart Commerce Private Limited. All rights reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
