import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users, Rocket, Sparkles, Navigation } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('stays');

  return (
    <div className="min-h-screen relative">
      {/* Background decoration */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]"></div>
      </div>

      {/* Navbar */}
      <nav className="sticky top-4 z-50 px-4 md:px-10">
        <div className="max-w-7xl mx-auto glass-panel rounded-2xl py-3 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/30 group-hover:scale-110 transition-transform">
              <span className="material-symbols-outlined">auto_awesome</span>
            </div>
            <span className="text-2xl font-extrabold tracking-tight text-background-dark">
              Homely<span className="text-primary">.</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium text-background-dark/70">
            <a href="#" className="hover:text-primary transition-colors">Destinations</a>
            <a href="#" className="hover:text-primary transition-colors font-bold text-primary">Antigravity Skill</a>
            <a href="#" className="hover:text-primary transition-colors">Experiences</a>
            <a href="#" className="hover:text-primary transition-colors">About</a>
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:block font-semibold text-background-dark/80 hover:text-primary px-4 py-2">Log In</button>
            <button className="bg-background-dark text-white px-6 py-2.5 rounded-xl font-bold hover:bg-primary transition-all shadow-md active:scale-95">
              Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-16 pb-24 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-bold animate-fade-in">
              <Sparkles size={16} />
              <span>REDEFINING MODERN TRAVEL</span>
            </div>
            <h1 className="text-6xl md:text-7xl font-extrabold leading-[1.1] tracking-tight text-background-dark">
              Master the <br />
              <span className="text-primary text-glow">Antigravity Skill</span>
            </h1>
            <p className="text-xl text-background-dark/70 max-w-lg leading-relaxed">
              Experience the next frontier of travel. Homely brings you the exclusive Antigravity Skill program, enabling weightless exploration across the globe's most futuristic retreats.
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-primary/90 transition-all shadow-xl shadow-primary/20 animate-glow">
                Defy Gravity Now
              </button>
              <button className="px-8 py-4 glass-card font-bold text-lg hover:bg-white/60 transition-all flex items-center gap-2">
                <span className="material-symbols-outlined">play_circle</span>
                Watch Experience
              </button>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-background-light bg-gray-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />
                  </div>
                ))}
              </div>
              <p className="text-sm font-medium text-background-dark/60">
                <span className="text-background-dark font-bold">2.5k+</span> travelers mastered the skill
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative z-10 animate-float">
              <div className="glass-panel p-6 rounded-[2.5rem] relative overflow-hidden">
                <div className="aspect-[4/5] rounded-[2rem] bg-gradient-to-br from-primary/20 to-background-dark/10 overflow-hidden relative group">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-48 h-48 bg-primary/20 rounded-full blur-[40px] animate-pulse"></div>
                    <Rocket size={120} className="text-primary drop-shadow-2xl rotate-[-45deg]" />
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 glass-card p-4 translate-y-2">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-primary uppercase tracking-widest">Next Launch</p>
                        <p className="text-lg font-extrabold text-background-dark">Zero-G Retreat, Alps</p>
                      </div>
                      <div className="w-10 h-10 bg-background-dark rounded-full flex items-center justify-center text-white">
                        <Navigation size={20} fill="currentColor" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-32 h-32 glass-panel rounded-full flex items-center justify-center animate-float" style={{animationDelay: '-2s'}}>
              <span className="material-symbols-outlined text-primary text-4xl">travel_explore</span>
            </div>
            <div className="absolute -bottom-6 -left-6 w-24 h-24 glass-panel rounded-3xl flex items-center justify-center animate-float" style={{animationDelay: '-4s'}}>
              <span className="material-symbols-outlined text-background-dark text-3xl">flight_takeoff</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 pb-24 space-y-32">
        {/* Search Panel */}
        <section className="-mt-12 relative z-20">
          <div className="glass-panel p-8 rounded-[2.5rem] shadow-2xl">
            <div className="flex gap-8 mb-8 border-b border-background-dark/5">
              {['Stays', 'Flights', 'Antigravity', 'Cars'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  className={`pb-4 px-2 font-bold transition-all relative ${
                    activeTab === tab.toLowerCase() ? 'text-primary' : 'text-background-dark/40 hover:text-background-dark/60'
                  }`}
                >
                  {tab}
                  {activeTab === tab.toLowerCase() && (
                    <div className="absolute bottom-0 left-0 w-full h-1 bg-primary rounded-full"></div>
                  )}
                </button>
              ))}
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-background-dark/50 ml-1">LOCATION</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                  <input type="text" placeholder="Where are you going?" className="glass-input w-full pl-12 h-14" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-background-dark/50 ml-1">CHECK IN</label>
                <div className="relative">
                  <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                  <input type="text" placeholder="Add dates" className="glass-input w-full pl-12 h-14" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold text-background-dark/50 ml-1">GUESTS</label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={20} />
                  <input type="text" placeholder="Add guests" className="glass-input w-full pl-12 h-14" />
                </div>
              </div>
              <div className="flex items-end">
                <button className="w-full h-14 bg-background-dark text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-primary transition-all shadow-lg">
                  <Search size={20} />
                  Search
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Skills Section */}
        <section>
          <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
            <div>
              <h2 className="text-4xl font-extrabold text-background-dark mb-4">Master the Elements</h2>
              <p className="text-background-dark/60 max-w-xl text-lg">
                Our exclusive training modules prepare you for the unique environments of our futuristic destinations.
              </p>
            </div>
            <button className="text-primary font-bold flex items-center gap-2 group">
              View all modules <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">arrow_forward</span>
            </button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'Basic Levitation', icon: 'settings_accessibility', desc: 'Learn the fundamentals of weightless movement in controlled environments.' },
              { title: 'Zero-G Navigation', icon: 'explore', desc: 'Master the art of navigating complex spaces without the pull of gravity.' },
              { title: 'Atmospheric Stability', icon: 'air', desc: 'Techniques for maintaining balance in varying atmospheric pressures.' }
            ].map((skill, i) => (
              <div key={i} className="glass-card p-8 group cursor-pointer">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-3xl">{skill.icon}</span>
                </div>
                <h3 className="text-2xl font-bold text-background-dark mb-3">{skill.title}</h3>
                <p className="text-background-dark/60 leading-relaxed">{skill.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Destination Cards */}
        <section>
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-4xl font-extrabold text-background-dark">Trending Retreats</h2>
            <div className="flex gap-2">
              <button className="w-12 h-12 glass-card flex items-center justify-center hover:bg-white transition-colors">
                <span className="material-symbols-outlined">chevron_left</span>
              </button>
              <button className="w-12 h-12 glass-card flex items-center justify-center hover:bg-white transition-colors">
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Nebula Heights', loc: 'Swiss Alps', price: '$1,200', img: 'https://images.unsplash.com/photo-1449156001935-d2863fb72690?auto=format&fit=crop&w=800&q=80' },
              { name: 'Aetheria Station', loc: 'Low Orbit', price: '$4,500', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80' },
              { name: 'The Void Garden', loc: 'Iceland', price: '$2,100', img: 'https://images.unsplash.com/photo-1518173946687-a4c8a9ba332f?auto=format&fit=crop&w=800&q=80' }
            ].map((dest, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden mb-6">
                  <img src={dest.img} alt={dest.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute top-6 right-6 glass-panel px-4 py-2 rounded-full">
                    <p className="font-bold text-background-dark">{dest.price}<span className="text-background-dark/50 text-sm font-medium">/night</span></p>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-background-dark mb-1">{dest.name}</h3>
                <div className="flex items-center gap-1 text-background-dark/50">
                  <MapPin size={16} />
                  <span className="font-medium">{dest.loc}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-background-dark text-white/40 py-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-sm">auto_awesome</span>
              </div>
              <span className="text-xl font-extrabold text-white">Homely.</span>
            </div>
            <p className="max-w-xs leading-relaxed">
              Pioneering the future of travel through antigravity technology and celestial hospitality.
            </p>
            <div className="flex gap-4">
              {['facebook', 'twitter', 'instagram'].map(s => (
                <div key={s} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer">
                  <span className="material-symbols-outlined">share</span>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Explore</h4>
            <ul className="space-y-4 font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">Destinations</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Experiences</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Antigravity Skill</a></li>
            </ul>
          </div>
          <div className="space-y-6">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Support</h4>
            <ul className="space-y-4 font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Safety Info</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-20 border-t border-white/5 mt-20 flex flex-col md:flex-row justify-between gap-6 text-sm">
          <p>© 2024 Homely Antigravity. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
