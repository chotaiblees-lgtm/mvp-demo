
import React, { useState, useEffect } from 'react';
import { ScreenName, Vendor } from '../types';

interface Props {
   onNavigate: (screen: ScreenName) => void;
}

// Extended Types for the Rich Marketplace
type TabMode = 'featured' | 'products' | 'services' | 'events';

const MarketplaceScreen: React.FC<Props> = ({ onNavigate }) => {
   const [activeTab, setActiveTab] = useState<TabMode>('featured');
   const [activeHeroSlide, setActiveHeroSlide] = useState(0);
   const [selectedOffer, setSelectedOffer] = useState<any | null>(null);
   const [searchQuery, setSearchQuery] = useState('');
   const [partnersExpanded, setPartnersExpanded] = useState(false);

   // --- DATA ---

   const heroSlides = [
      { id: 1, title: 'Summer Eco-Sale', subtitle: 'Up to 50% off sustainable fashion', bg: 'from-orange-400 to-amber-600', image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=600' },
      { id: 2, title: 'Zero Waste Kit', subtitle: 'Starter bundle for your home', bg: 'from-emerald-500 to-teal-700', image: 'https://images.unsplash.com/photo-1611284446314-60a58ac0deb9?auto=format&fit=crop&q=80&w=600' },
      { id: 3, title: 'Eat Green', subtitle: 'Organic boxes delivered free', bg: 'from-green-600 to-lime-600', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=600' }
   ];

   const flashDeals = [
      { id: 'f1', title: '50% OFF Lunch', partner: 'Salad Jar', category: 'Food', time: '02:45:12', bg: 'from-green-500 to-emerald-700', icon: 'fa-leaf' },
      { id: 'f2', title: 'B1G1 Coffee', partner: 'Arabica', category: 'Food', time: '05:12:30', bg: 'from-amber-700 to-orange-900', icon: 'fa-coffee' },
      { id: 'f3', title: 'Free Audit', partner: 'Energy+', category: 'Retail', time: '12:00:00', bg: 'from-blue-600 to-indigo-800', icon: 'fa-solar-panel' },
   ];

   const collections = [
      { id: 'c1', type: 'Hotel', name: 'Al Maha Resort', subtitle: 'Dubai Desert', discount: '20% OFF', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=300' },
      { id: 'c2', type: 'Fashion', name: 'The Giving Mvmnt', subtitle: 'Recycled Fabrics', discount: 'New Collection', image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=300' },
      { id: 'c3', type: 'Hotel', name: 'Zaya Nurai', subtitle: 'Abu Dhabi', discount: '15% OFF', image: 'https://images.unsplash.com/photo-1573047330191-fb342b1be381?auto=format&fit=crop&q=80&w=300' },
   ];

   const vendors: Vendor[] = [
      { id: '1', name: 'The Green Ecostore', category: 'Home', discount: '15% OFF', logo: 'fa-leaf', image: 'linear-gradient(to bottom right, #a8e063, #56ab2f)', isPremium: true },
      { id: '2', name: 'Organic Foods & Café', category: 'Food', discount: '20% OFF', logo: 'fa-carrot', image: 'linear-gradient(to bottom right, #F2994A, #F2C94C)' },
      { id: '3', name: 'Sustainable Wear', category: 'Fashion', discount: '10% OFF', logo: 'fa-tshirt', image: 'linear-gradient(to bottom right, #8E2DE2, #4A00E0)' },
      { id: '4', name: 'Solarify', category: 'Energy', discount: 'Free Audit', logo: 'fa-solar-panel', image: 'linear-gradient(to bottom right, #f12711, #f5af19)' },
      { id: '5', name: 'Lush Cosmetics', category: 'Beauty', discount: 'Free Gift', logo: 'fa-pump-soap', image: 'linear-gradient(to bottom right, #EC4899, #be185d)' },
      { id: '6', name: 'Sprout', category: 'Food', discount: 'Meal Plan Deal', logo: 'fa-seedling', image: 'linear-gradient(to bottom right, #10B981, #047857)' }
   ];

   // --- NEW RICH DATA (Merged from Phase 4) ---

   const products = [
      { id: 'p1', name: 'Reusable Water Bottle', price: 59, wdaEarn: 50, category: 'Home', image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&q=80&w=300', description: 'Premium stainless steel water bottle. BPA-free.', rating: 4.8 },
      { id: 'p2', name: 'Solar Phone Charger', price: 149, wdaEarn: 150, category: 'Tech', image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=300', description: 'High-efficiency solar panel with 20000mAh battery.', rating: 4.9 },
      { id: 'p3', name: 'Organic Cotton Tote', price: 25, wdaEarn: 25, category: 'Fashion', image: 'https://images.unsplash.com/photo-1597633425046-08f5110420b5?auto=format&fit=crop&q=80&w=300', description: 'Durable organic cotton tote bag.', rating: 4.5 },
      { id: 'p4', name: 'Beeswax Wraps Set', price: 45, wdaEarn: 40, category: 'Home', image: 'https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&q=80&w=300', description: 'Natural alternative to plastic wrap.', rating: 4.7 },
   ];

   const services = [
      { id: 's1', name: 'Solar Installation', provider: 'DEWA Certified', price: 'AED 5k+', wdaEarn: 500, icon: 'fa-solar-panel', image: 'linear-gradient(to bottom right, #f59e0b, #d97706)', desc: 'Professional solar panel installation.' },
      { id: 's2', name: 'E-waste Pickup', provider: 'Green UAE', price: 'Free', wdaEarn: 100, icon: 'fa-recycle', image: 'linear-gradient(to bottom right, #10b981, #059669)', desc: 'Free doorstep pickup for electronics.' },
      { id: 's3', name: 'Organic Cleaning', provider: 'EcoClean Pro', price: 'AED 150+', wdaEarn: 200, icon: 'fa-sparkles', image: 'linear-gradient(to bottom right, #8b5cf6, #7c3aed)', desc: 'Non-toxic, eco-friendly cleaning.' },
      { id: 's4', name: 'EV Charger Setup', provider: 'Volt UAE', price: 'AED 2k+', wdaEarn: 400, icon: 'fa-bolt', image: 'linear-gradient(to bottom right, #3b82f6, #2563eb)', desc: 'Home EV charging station installation.' },
   ];

   const events = [
      { id: 'e1', name: 'Beach Cleanup', date: 'Jan 25', price: 'Free', wdaEarn: 300, image: 'https://images.unsplash.com/photo-1618477461853-5f8dd68aa395?auto=format&fit=crop&q=80&w=600', location: 'Jumeirah Beach' },
      { id: 'e2', name: 'Ghaf Tree Planting', date: 'Feb 05', price: 'AED 50', wdaEarn: 500, image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=600', location: 'Al Qudra' },
      { id: 'e3', name: 'Desert Safari Eco', date: 'Feb 20', price: 'AED 250', wdaEarn: 400, image: 'https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?auto=format&fit=crop&q=80&w=600', location: 'Dubai Reserve' },
   ];

   // Auto-scroll logic
   useEffect(() => {
      const heroInterval = setInterval(() => setActiveHeroSlide(p => (p + 1) % heroSlides.length), 5000);
      return () => clearInterval(heroInterval);
   }, []);

   const visibleVendors = partnersExpanded ? vendors : vendors.slice(0, 3);

   return (
      <div className="bg-[var(--bg-primary)] min-h-full pb-32">

         {/* 1. STICKY GLASS HEADER */}
         <div className="sticky top-0 z-40 bg-[var(--bg-primary)]/90 backdrop-blur-xl pt-12 pb-2 px-5 border-b border-[var(--border-light)]/50 shadow-sm transition-all">
            <div className="flex justify-between items-center mb-4">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[var(--forest-deep)] to-[var(--teal)] flex items-center justify-center text-white shadow-lg shadow-green-900/20">
                     <i className="fas fa-shopping-bag"></i>
                  </div>
                  <div>
                     <div className="text-[10px] text-[var(--text-secondary)] font-bold uppercase tracking-wider">Marketplace</div>
                     <div className="text-xl font-extrabold text-[var(--text-primary)] font-jakarta leading-none">Explore <span className="text-xs text-[var(--forest-light)]">Everything</span></div>
                  </div>
               </div>
               <div className="flex items-center gap-2">
                  <div className="px-3 py-1.5 bg-[var(--bg-tertiary)] rounded-xl flex items-center gap-2 border border-[var(--border-light)]">
                     <i className="fas fa-wallet text-[var(--forest-light)] text-xs"></i>
                     <span className="text-xs font-bold text-[var(--text-primary)]">2,850</span>
                  </div>
                  <button
                     onClick={() => onNavigate(ScreenName.CAMERA)}
                     className="w-10 h-10 rounded-xl bg-[var(--bg-tertiary)] text-[var(--text-primary)] flex items-center justify-center hover:bg-[var(--forest-light)] hover:text-white transition-all shadow-sm"
                  >
                     <i className="fas fa-qrcode"></i>
                  </button>
               </div>
            </div>

            <div className="relative">
               <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
               <input
                  type="text"
                  placeholder="Search brands, products, services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/80 h-11 rounded-2xl pl-12 pr-4 text-sm font-medium border border-[var(--border-light)] focus:border-[var(--forest-light)] focus:ring-2 focus:ring-green-100 outline-none shadow-sm transition-all"
               />
            </div>

            {/* TABS NAVIGATION */}
            <div className="flex gap-1 mt-4 p-1 bg-[var(--bg-tertiary)] rounded-xl overflow-x-auto no-scrollbar">
               {(['featured', 'products', 'services', 'events'] as const).map(tab => (
                  <button
                     key={tab}
                     onClick={() => setActiveTab(tab)}
                     className={`flex-1 min-w-[80px] py-2 px-3 rounded-lg text-[10px] font-black uppercase tracking-wide transition-all ${activeTab === tab
                           ? 'bg-white text-[var(--text-primary)] shadow-sm'
                           : 'text-[var(--text-secondary)] hover:bg-white/50'
                        }`}
                  >
                     {tab}
                  </button>
               ))}
            </div>
         </div>

         <div className="p-5 space-y-8 animate-[fadeIn_0.3s_ease-out]">

            {/* 2. HERO CAROUSEL (Always Visible or conditional? User liked it. Let's keep it for 'Featured' and maybe smaller for others, or just always there) 
            For less clutter, let's keep it ONLY on Featured tab, or show different hero for different tabs? 
            User said "hero section ... and below it there were certain other offers". 
            Let's keep the Main Hero on Featured, and maybe specific banners on others? 
            For MVP simplicity and impact, let's keep it on Featured for the WOW factor.
        */}

            {activeTab === 'featured' && (
               <>
                  <div className="relative w-full h-48 rounded-[32px] overflow-hidden shadow-lg group">
                     {heroSlides.map((slide, index) => (
                        <div
                           key={slide.id}
                           className={`absolute inset-0 transition-opacity duration-1000 ${index === activeHeroSlide ? 'opacity-100' : 'opacity-0'}`}
                        >
                           <div className="absolute inset-0 bg-cover bg-center transition-transform duration-[10000ms] ease-linear scale-100 group-hover:scale-110" style={{ backgroundImage: `url(${slide.image})` }}></div>
                           <div className={`absolute inset-0 bg-gradient-to-r ${slide.bg} opacity-80 mix-blend-multiply`}></div>
                           <div className="absolute inset-0 bg-black/10"></div>

                           <div className="absolute bottom-0 left-0 p-6 w-full z-10">
                              <div className="inline-block px-2 py-1 bg-white/20 backdrop-blur-md rounded-lg text-[10px] font-bold text-white uppercase mb-2 border border-white/20">Featured</div>
                              <h2 className="text-2xl font-bold text-white mb-1 drop-shadow-md">{slide.title}</h2>
                              <p className="text-white/90 text-sm mb-3">{slide.subtitle}</p>
                              <button className="px-5 py-2 bg-white text-[var(--text-primary)] rounded-xl text-xs font-bold hover:bg-gray-100 transition-colors shadow-lg">Shop Now</button>
                           </div>
                        </div>
                     ))}
                     <div className="absolute bottom-4 right-4 flex gap-1.5 z-20">
                        {heroSlides.map((_, i) => (
                           <div key={i} className={`h-1.5 rounded-full transition-all duration-300 ${i === activeHeroSlide ? 'w-6 bg-white' : 'w-1.5 bg-white/50'}`}></div>
                        ))}
                     </div>
                  </div>

                  {/* FLASH DEALS */}
                  <div className="bg-[var(--bg-tertiary)]/50 rounded-[32px] p-5 border border-[var(--border-light)]">
                     <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg text-[var(--text-primary)] flex items-center gap-2">
                           <i className="fas fa-bolt text-amber-500 animate-pulse"></i> Flash Deals
                        </h3>
                     </div>
                     <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1 snap-x">
                        {flashDeals.map((deal) => (
                           <div key={deal.id} onClick={() => setSelectedOffer({ ...deal, type: 'flash' })} className="snap-start min-w-[200px] bg-white rounded-2xl p-3 border border-[var(--border-light)] shadow-sm relative overflow-hidden cursor-pointer active:scale-95 transition-transform">
                              <div className="flex items-center gap-3">
                                 <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${deal.bg} flex items-center justify-center text-white text-lg shrink-0`}>
                                    <i className={`fas ${deal.icon}`}></i>
                                 </div>
                                 <div className="flex-1 min-w-0">
                                    <div className="text-[9px] font-bold text-[var(--text-muted)] uppercase truncate">{deal.partner}</div>
                                    <div className="text-sm font-bold text-[var(--text-primary)] leading-tight truncate">{deal.title}</div>
                                    <div className="text-[10px] font-mono text-red-500 mt-1 flex items-center gap-1">
                                       <i className="far fa-clock"></i> {deal.time}
                                    </div>
                                 </div>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* COLLECTIONS */}
                  <div>
                     <h3 className="font-bold text-lg text-[var(--text-primary)] mb-4">Eco-Collections</h3>
                     <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 -mx-5 px-5 snap-x">
                        {collections.map((item) => (
                           <div key={item.id} onClick={() => setSelectedOffer({ ...item, category: item.type })} className="snap-center min-w-[220px] bg-white rounded-[24px] overflow-hidden shadow-sm border border-[var(--border-light)] group cursor-pointer hover:shadow-md transition-all">
                              <div className="h-32 relative">
                                 <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                                 <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg text-[10px] font-bold text-white shadow-sm">{item.type}</div>
                                 <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-[10px] font-bold text-[var(--forest-deep)] shadow-sm">{item.discount}</div>
                              </div>
                              <div className="p-3">
                                 <h4 className="font-bold text-sm text-[var(--text-primary)]">{item.name}</h4>
                                 <div className="text-[10px] text-[var(--text-secondary)] mt-1">{item.subtitle}</div>
                              </div>
                           </div>
                        ))}
                     </div>
                  </div>

                  {/* ALL PARTNERS PREVIEW */}
                  <div className="bg-white rounded-[32px] p-5 shadow-sm border border-[var(--border-light)]">
                     <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-lg text-[var(--text-primary)]">Top Partners</h3>
                        <button onClick={() => setPartnersExpanded(!partnersExpanded)} className="text-xs font-bold text-[var(--forest-light)]">
                           {partnersExpanded ? 'Show Less' : 'View All'}
                        </button>
                     </div>
                     <div className="space-y-4">
                        {visibleVendors.map(vendor => (
                           <div key={vendor.id} onClick={() => setSelectedOffer(vendor)} className="flex items-center gap-4 group cursor-pointer border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-xl shadow-sm shrink-0" style={{ background: vendor.image }}>
                                 <i className={`fas ${vendor.logo}`}></i>
                              </div>
                              <div className="flex-1 min-w-0">
                                 <h4 className="font-bold text-[var(--text-primary)] text-sm">{vendor.name}</h4>
                                 <div className="text-[10px] font-bold text-[var(--forest-deep)]">{vendor.discount}</div>
                              </div>
                              <i className="fas fa-chevron-right text-gray-300 group-hover:text-[var(--forest-light)] transition-colors"></i>
                           </div>
                        ))}
                     </div>
                  </div>
               </>
            )}

            {activeTab === 'products' && (
               <div className="grid grid-cols-2 gap-4 animate-[fadeIn_0.3s_ease-out]">
                  {products.map(product => (
                     <div key={product.id} onClick={() => setSelectedOffer({ ...product, type: 'product' })} className="bg-white rounded-[24px] overflow-hidden border border-[var(--border-light)] shadow-sm hover:shadow-md transition-all cursor-pointer group">
                        <div className="relative h-40">
                           <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                           <div className="absolute top-2 right-2 bg-amber-100 text-amber-700 px-2 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-sm">
                              <i className="fas fa-coins text-[8px]"></i> +{product.wdaEarn}
                           </div>
                        </div>
                        <div className="p-3">
                           <h4 className="font-bold text-sm text-[var(--text-primary)] mb-1 line-clamp-1">{product.name}</h4>
                           <div className="flex items-center justify-between">
                              <div className="flex items-center gap-1">
                                 <i className="fas fa-star text-amber-400 text-[10px]"></i>
                                 <span className="text-[10px] text-[var(--text-muted)]">{product.rating}</span>
                              </div>
                              <span className="text-xs font-bold text-[var(--text-primary)]">AED {product.price}</span>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            )}

            {activeTab === 'services' && (
               <div className="space-y-4 animate-[fadeIn_0.3s_ease-out]">
                  {services.map(service => (
                     <div key={service.id} onClick={() => setSelectedOffer({ ...service, type: 'service' })} className="bg-white rounded-[24px] p-4 border border-[var(--border-light)] shadow-sm flex items-start gap-4 cursor-pointer hover:border-[var(--forest-light)] transition-all">
                        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl shrink-0 shadow-sm" style={{ background: service.image }}>
                           <i className={`fas ${service.icon}`}></i>
                        </div>
                        <div className="flex-1 min-w-0">
                           <div className="flex justify-between items-start mb-1">
                              <div>
                                 <div className="text-[9px] font-bold text-[var(--text-muted)] uppercase tracking-wide">{service.provider}</div>
                                 <h4 className="font-bold text-[var(--text-primary)]">{service.name}</h4>
                              </div>
                              <div className="bg-amber-100 text-amber-700 px-2 py-1 rounded-full text-[10px] font-bold flex items-center gap-1">
                                 <i className="fas fa-coins text-[8px]"></i> +{service.wdaEarn}
                              </div>
                           </div>
                           <div className="flex items-center justify-between mt-2">
                              <span className="text-xs font-bold text-[var(--forest-deep)]">{service.price}</span>
                              <button className="text-[10px] font-bold bg-[var(--bg-tertiary)] text-[var(--text-primary)] px-3 py-1.5 rounded-lg hover:bg-[var(--forest-light)] hover:text-white transition-colors">View</button>
                           </div>
                        </div>
                     </div>
                  ))}
               </div>
            )}

            {activeTab === 'events' && (
               <div className="space-y-4 animate-[fadeIn_0.3s_ease-out]">
                  {events.map(event => (
                     <div key={event.id} onClick={() => setSelectedOffer({ ...event, type: 'event' })} className="bg-white rounded-[24px] overflow-hidden border border-[var(--border-light)] shadow-sm cursor-pointer hover:shadow-md transition-all">
                        <div className="h-32 relative">
                           <img src={event.image} alt={event.name} className="w-full h-full object-cover" />
                           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                           <div className="absolute bottom-3 left-3 text-white">
                              <div className="text-[10px] font-bold bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-md inline-block mb-1 border border-white/20">{event.date}</div>
                              <h4 className="font-bold text-lg leading-tight">{event.name}</h4>
                           </div>
                           <div className="absolute top-3 right-3 bg-amber-100 text-amber-900 px-2 py-1 rounded-lg text-[10px] font-bold shadow-sm">
                              +{event.wdaEarn} Wda
                           </div>
                        </div>
                        <div className="p-4 flex items-center justify-between">
                           <div className="flex items-center gap-2 text-[10px] text-[var(--text-secondary)] font-bold">
                              <i className="fas fa-map-marker-alt text-[var(--forest-light)]"></i> {event.location}
                           </div>
                           <span className="text-xs font-black text-[var(--text-primary)]">{event.price}</span>
                        </div>
                     </div>
                  ))}
               </div>
            )}

         </div>

         {/* UNIVERSAL REDEMPTION MODAL */}
         {selectedOffer && (
            <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm" onClick={() => setSelectedOffer(null)}>
               <div className="bg-[var(--bg-primary)] w-full rounded-t-[32px] overflow-hidden flex flex-col animate-[slideUp_0.4s_cubic-bezier(0.16,1,0.3,1)] max-h-[90vh]" onClick={e => e.stopPropagation()}>

                  {/* Modal Header Image */}
                  <div className="h-56 relative flex items-center justify-center overflow-hidden">
                     {selectedOffer.image && selectedOffer.image.startsWith('http') ? (
                        <img src={selectedOffer.image} className="absolute inset-0 w-full h-full object-cover" />
                     ) : (
                        <div className="absolute inset-0" style={{ background: selectedOffer.image || 'var(--forest-deep)' }}></div>
                     )}
                     <div className="absolute inset-0 bg-black/30"></div>

                     <button onClick={() => setSelectedOffer(null)} className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/20 text-white flex items-center justify-center hover:bg-black/30 backdrop-blur-md z-20">
                        <i className="fas fa-times"></i>
                     </button>

                     {(selectedOffer.logo || selectedOffer.icon) && (
                        <div className="w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-xl border border-white/30 flex items-center justify-center text-5xl text-white shadow-2xl relative z-10">
                           <i className={`fas ${selectedOffer.logo || selectedOffer.icon}`}></i>
                        </div>
                     )}
                  </div>

                  <div className="p-6 bg-[var(--bg-primary)] -mt-6 rounded-t-[32px] relative z-10 flex-1 overflow-y-auto">
                     <div className="text-center mb-6">
                        <div className="inline-block px-2 py-0.5 bg-[var(--forest-light)] text-white text-[10px] font-bold uppercase rounded-md mb-2">
                           {selectedOffer.category || selectedOffer.type || 'Offer'}
                        </div>
                        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-1">{selectedOffer.name || selectedOffer.title || selectedOffer.partner}</h2>
                        <p className="text-[var(--text-secondary)]">
                           {selectedOffer.description || selectedOffer.desc || 'Exclusive Benefit'}
                        </p>
                     </div>

                     {/* Pricing / Reward Block */}
                     <div className="bg-white border-2 border-[var(--border-light)] rounded-2xl p-4 flex items-center justify-between mb-6 shadow-sm">
                        <div>
                           <div className="text-[10px] font-bold text-[var(--text-muted)] uppercase">Cost</div>
                           <div className="text-lg font-bold text-[var(--text-primary)]">{selectedOffer.price || selectedOffer.discount || 'Free'}</div>
                        </div>
                        <div className="text-right">
                           <div className="text-[10px] font-bold text-[var(--text-muted)] uppercase">You Earn</div>
                           <div className="text-lg font-bold text-emerald-600">+{selectedOffer.wdaEarn || 0} Wda</div>
                        </div>
                     </div>

                     <button className="w-full py-4 bg-gradient-to-r from-[var(--forest-light)] to-[var(--forest-deep)] text-white rounded-2xl font-bold shadow-lg shadow-green-500/30 active:scale-[0.98] transition-transform flex items-center justify-center gap-3 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                        <i className="fas fa-check-circle"></i> {selectedOffer.type === 'product' ? 'Add to Cart' : selectedOffer.type === 'service' ? 'Request Service' : selectedOffer.type === 'event' ? 'Register Now' : 'Redeem Offer'}
                     </button>
                  </div>
               </div>
            </div>
         )}

      </div>
   );
};

export default MarketplaceScreen;
