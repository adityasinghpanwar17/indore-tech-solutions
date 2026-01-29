import React from 'react';
import { 
  Globe, 
  ShoppingCart, 
  Zap, 
  MessageCircle, 
  Phone, 
  Check, 
  Clock, 
  ShieldCheck,
  TrendingUp,
  Layout
} from 'lucide-react';
import { motion } from 'framer-motion';

// --- IMAGE IMPORT ---
import logo from './assets/logo.png';

export default function App() {
  const whatsappLink = "https://wa.me/917879370732?text=Hi Aditya, I'm interested in a business website.";

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-100">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          {/* INTEGRATED LOGO */}
          <div className="flex items-center cursor-pointer" onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}>
            <img 
              src={logo} 
              alt="Indore Tech Solutions Logo" 
              className="h-10 md:h-12 w-auto object-contain" 
            />
          </div>

          <div className="hidden md:flex gap-8 font-semibold text-slate-600 text-sm">
            <a href="#pricing" className="hover:text-blue-600 transition">Services & Pricing</a>
            <a href="#why-us" className="hover:text-blue-600 transition">Why Us</a>
            <a href="#work" className="hover:text-blue-600 transition">Our Work</a>
          </div>

          <a href="tel:7879370732" className="bg-blue-600 text-white px-5 py-2 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-blue-700 transition shadow-lg shadow-blue-100">
            <Phone size={16} /> 7879370732
          </a>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <header className="pt-40 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight leading-tight"
          >
            We Build Modern Websites That <span className="text-blue-600">Grow Your Business</span>
          </motion.h1>
          <p className="text-xl md:text-2xl text-slate-500 mb-10 max-w-3xl mx-auto font-medium">
            Business Websites • E-Commerce • Annual Maintenance
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href={whatsappLink} target="_blank" rel="noreferrer" className="bg-green-600 text-white px-10 py-4 rounded-2xl font-bold text-lg flex items-center gap-3 hover:bg-green-700 transition shadow-xl shadow-green-100">
              <MessageCircle size={22} /> WhatsApp Now
            </a>
            <button onClick={() => document.getElementById('pricing').scrollIntoView({behavior: 'smooth'})} className="bg-slate-900 text-white px-10 py-4 rounded-2xl font-bold text-lg hover:bg-slate-800 transition">
              Get Free Consultation
            </button>
          </div>
        </div>
      </header>

      {/* --- SERVICES & PRICING --- */}
      <section id="pricing" className="py-24 bg-slate-50 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Transparent Pricing</h2>
            <p className="text-slate-500 font-medium text-lg">Choose the best plan for your business needs</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Business Plan */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:border-blue-500 transition-all">
              <div className="mb-6">
                <Layout className="text-blue-600 mb-4" size={40} />
                <h3 className="text-2xl font-bold">Business Site</h3>
                <p className="text-slate-500 mt-2">Perfect for Doctors, Clinics & Local Shops</p>
              </div>
              <div className="text-4xl font-black mb-8">₹10k - ₹25k</div>
              <ul className="space-y-4 mb-10">
                <li className="flex gap-2 items-center"><Check className="text-green-500" size={18}/> Responsive Design</li>
                <li className="flex gap-2 items-center"><Check className="text-green-500" size={18}/> 5-7 Core Pages</li>
                <li className="flex gap-2 items-center"><Check className="text-green-500" size={18}/> Google Maps Integration</li>
                <li className="flex gap-2 items-center"><Check className="text-green-500" size={18}/> 1 Year Support</li>
              </ul>
              <a href={whatsappLink} className="block text-center py-4 bg-slate-100 font-bold rounded-xl hover:bg-blue-600 hover:text-white transition">Choose Basic</a>
            </div>

            {/* E-Commerce Plan */}
            <div className="bg-white p-8 rounded-3xl border-2 border-blue-600 shadow-xl relative scale-105 z-10">
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest">Most Popular</div>
              <div className="mb-6">
                <ShoppingCart className="text-blue-600 mb-4" size={40} />
                <h3 className="text-2xl font-bold">E-Commerce Store</h3>
                <p className="text-slate-500 mt-2">Sell products online 24/7</p>
              </div>
              <div className="text-4xl font-black mb-8">₹30k - ₹50k</div>
              <ul className="space-y-4 mb-10 text-slate-700">
                <li className="flex gap-2 items-center"><Check className="text-green-500" size={18}/> Product Management</li>
                <li className="flex gap-2 items-center"><Check className="text-green-500" size={18}/> Secure Checkout</li>
                <li className="flex gap-2 items-center"><Check className="text-green-500" size={18}/> User Accounts</li>
                <li className="flex gap-2 items-center"><Check className="text-green-500" size={18}/> Admin Dashboard</li>
              </ul>
              <a href={whatsappLink} className="block text-center py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition shadow-lg">Scale My Business</a>
            </div>

            {/* Maintenance Plan */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
              <div className="mb-6">
                <Zap className="text-blue-600 mb-4" size={40} />
                <h3 className="text-2xl font-bold">Maintenance</h3>
                <p className="text-slate-500 mt-2">Keep your site fresh & secure</p>
              </div>
              <div className="text-2xl font-bold mb-2">Starting at</div>
              <div className="text-4xl font-black mb-8">₹2k <span className="text-lg text-slate-400 font-normal">/mo</span></div>
              <ul className="space-y-4 mb-10 text-slate-700">
                <li className="flex gap-2 items-center"><Check className="text-green-500" size={18}/> Content Updates</li>
                <li className="flex gap-2 items-center"><Check className="text-green-500" size={18}/> Security Backups</li>
                <li className="flex gap-2 items-center"><Check className="text-green-500" size={18}/> Optimization</li>
              </ul>
              <a href={whatsappLink} className="block text-center py-4 bg-slate-100 font-bold rounded-xl hover:bg-slate-200 transition">Get Support</a>
            </div>
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section id="why-us" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black mb-8 leading-tight text-slate-900">Why Indore Tech Solutions?</h2>
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 h-fit"><Clock size={24}/></div>
                  <div><h4 className="font-bold text-xl mb-1 text-slate-900">Fast Delivery</h4><p className="text-slate-500">Launch your business site in just 7-10 days.</p></div>
                </div>
                <div className="flex gap-6">
                  <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 h-fit"><TrendingUp size={24}/></div>
                  <div><h4 className="font-bold text-xl mb-1 text-slate-900">Affordable Pricing</h4><p className="text-slate-500">Enterprise quality at local, transparent rates.</p></div>
                </div>
                <div className="flex gap-6">
                  <div className="bg-blue-50 p-4 rounded-2xl text-blue-600 h-fit"><ShieldCheck size={24}/></div>
                  <div><h4 className="font-bold text-xl mb-1 text-slate-900">Local Support (Indore/Sanawad)</h4><p className="text-slate-500">We are local. Available for in-person meetings anytime.</p></div>
                </div>
              </div>
            </div>
            <div className="bg-slate-900 p-12 rounded-[3rem] text-white">
              <h3 className="text-2xl font-bold mb-6 italic text-blue-400">"Our mission is to help local Indian entrepreneurs compete globally with premium digital technology."</h3>
              <p className="text-slate-400 font-medium">Aditya Panwar - Founder & Engineer (B.Tech CSE)</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- WORK / TESTIMONIALS --- */}
      <section id="work" className="py-24 bg-slate-50 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-black mb-12 text-slate-900">Trusted by Local Leaders</h2>
          <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100 italic text-xl text-slate-700 leading-relaxed">
            "Extremely professional work. Aditya understood our photography business needs and delivered a fast, beautiful site on time."
            <div className="mt-6 text-base font-bold text-blue-600 not-italic uppercase tracking-widest">— Yash Photography</div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="py-16 bg-white border-t border-slate-100 text-center flex flex-col items-center">
        <img 
          src={logo} 
          alt="Indore Tech Solutions" 
          className="h-10 w-auto mb-6 opacity-80" 
        />
        <p className="text-slate-400 mb-8 max-w-sm mx-auto px-4 text-sm">
          Providing high-end web engineering for Indore, Sanawad, and beyond. Built by Aditya Panwar.
        </p>
        <div className="flex justify-center gap-8 mb-8 text-sm font-bold text-slate-600">
          <a href="tel:7879370732" className="hover:text-blue-600">+91 7879370732</a>
          <a href="mailto:adityapanwar102@gmail.com" className="hover:text-blue-600">Email Us</a>
        </div>
        <div className="text-xs text-slate-400 uppercase tracking-widest">© 2026 Indore Tech Solutions. Built with React & Tailwind v4.</div>
      </footer>

      {/* --- FLOATING CTA --- */}
      <a 
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform"
      >
        <MessageCircle size={32} />
      </a>

    </div>
  );
}