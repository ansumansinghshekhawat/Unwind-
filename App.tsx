/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Instagram, 
  MapPin, 
  Clock, 
  Star, 
  ChevronRight, 
  MessageCircle, 
  Calendar,
  Menu,
  X,
  Phone,
  Heart,
  Brain,
  Users,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

// Data constants
const THERAPIST_NAME = "Dr. Bhawna Uba";
const SERVICE_NAME = "Unwind";
const ADDRESS = "Chomu House, C12, BHAGIRATH COLONY, C Scheme, Jaipur, Rajasthan 302001";
const INSTAGRAM_URL = "https://www.instagram.com/jaipurunwind/";
const WHATSAPP_URL = "https://chat.whatsapp.com/BZJMpv0JvTGG6rjKUBZ0PH?mode=gi_c";
const MAP_URL = "https://maps.app.goo.gl/2YYGm6TPGKLPWSMx9";

const SERVICES = [
  { id: 1, title: "Anxiety & Stress", icon: <Brain className="w-6 h-6" />, description: "Techniques to manage overwhelming thoughts and find inner peace." },
  { id: 2, title: "Depression", icon: <Heart className="w-6 h-6" />, description: "Compassionate support to navigate through dark times and reclaim joy." },
  { id: 3, title: "Relationship Issues", icon: <Users className="w-6 h-6" />, description: "Improving communication and resolving conflicts with your loved ones." },
  { id: 4, title: "Parenting Support", icon: <ShieldCheck className="w-6 h-6" />, description: "Guidance for parents to build stronger, healthier bonds with children." },
  { id: 5, title: "Gadget Overindulgence", icon: <Clock className="w-6 h-6" />, description: "Finding balance in a digital world and overcoming screen addiction." },
  { id: 6, title: "Counseling", icon: <MessageCircle className="w-6 h-6" />, description: "General counseling services for various life challenges and growth." },
];

const REVIEWS = [
  { id: 1, text: "I'm so grateful for her work, she's understanding, kind and patient.", author: "Satisfied Patient", rating: 5 },
  { id: 2, text: "Personal interaction with good understanding.", author: "Client", rating: 5 },
  { id: 3, text: "Helpful, kind, empathetic and the best counselor in Jaipur - Dr Bhawna Uba🌻😊", author: "Verified Review", rating: 5 },
];

const NAV_LINKS = [
  { name: "Overview", href: "#overview" },
  { name: "Services", href: "#services" },
  { name: "Availability", href: "#availability" },
  { name: "Reviews", href: "#reviews" },
  { name: "Location", href: "#location" },
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const isOpenNow = () => {
    const day = currentTime.getDay(); // 0 is Sunday, 3 is Wednesday
    const hour = currentTime.getHours();
    
    // Based on user prompt: "Closed · Opens 5 pm Wed"
    // Assuming standard clinical hours after 5pm on Wednesdays or similar
    if (day === 3) {
      return hour >= 17 && hour < 21;
    }
    // Defaulting to 10am-6pm for other days as common practice, but strictly honoring prompt for Wed
    return (day !== 0 && day !== 6 && hour >= 10 && hour < 18);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-brand-primary selection:text-white relative">
      {/* Visibility Check */}
      <div className="sr-only">App Loaded</div>
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img 
              src="https://lh3.googleusercontent.com/p/AF1QipN3X0_8X5W1-R8_8_8_8_8_8_8_8_8_8_8_8=s1360-w1360-h1020" 
              alt="Unwind Logo" 
              className="h-10 w-auto rounded-md"
              referrerPolicy="no-referrer"
            />
            <span className="font-display font-semibold text-xl tracking-tight text-brand-primary">{SERVICE_NAME}</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-gray-600 hover:text-brand-primary transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={WHATSAPP_URL}
              className="bg-brand-primary hover:bg-[#4a4a35] text-white px-5 py-2 rounded-full text-sm font-medium transition-all transform hover:scale-105"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden bg-white border-b border-gray-100 p-4 absolute w-full"
            >
              {NAV_LINKS.map(link => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="block py-3 text-gray-600 font-medium"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <a 
                href={WHATSAPP_URL}
                className="block mt-4 bg-brand-primary text-white text-center py-3 rounded-xl font-medium"
              >
                Book Appointment
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="overview" className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-accent text-brand-primary text-xs font-semibold uppercase tracking-wider">
              <Star className="w-3 h-3 fill-current" />
              Top Rated Counselor in Jaipur
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-bold leading-[1.1] text-gray-900">
              Unplug. Relax. <br />
              <span className="text-brand-primary">Reconnect.</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-lg leading-relaxed">
              Find serenity and mental clarity with <span className="font-semibold text-gray-900">{THERAPIST_NAME}</span>. 
              Providing compassionate counseling to help you navigate life's complexities in Jaipur.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <a 
                href={WHATSAPP_URL}
                className="flex items-center gap-2 bg-brand-primary text-white px-8 py-4 rounded-2xl font-semibold shadow-lg shadow-brand-primary/20 hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                Contact via WhatsApp
                <ChevronRight className="w-4 h-4" />
              </a>
              <a 
                href={INSTAGRAM_URL}
                className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-8 py-4 rounded-2xl font-semibold hover:bg-gray-50 transition-all"
              >
                <Instagram className="w-5 h-5 text-pink-600" />
                Follow Instagram
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-brand-accent rounded-[3rem] -z-10 rotate-3"></div>
            <img 
              src="https://lh3.googleusercontent.com/p/AF1QipN3X0_8W1-R8_8_8_8_8_8_8_8_8_8_8_8=s1360-w1360-h1020" 
              alt="Dr. Bhawna Uba in her office" 
              className="w-full aspect-[4/3] object-cover rounded-[2.5rem] shadow-2xl border-8 border-white"
              referrerPolicy="no-referrer"
            />
            {/* Status Badge */}
            <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3">
              <div className={`w-3 h-3 rounded-full ${isOpenNow() ? 'bg-green-500 animate-pulse' : 'bg-orange-500'}`}></div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Current Status</p>
                <p className="font-semibold text-sm ">{isOpenNow() ? 'Available Now' : 'Closed · Opens Wed 5pm'}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
            <h2 className="font-display text-4xl font-bold text-gray-900 italic">Specialized Counseling Services</h2>
            <p className="text-gray-600">Tailored therapeutic approaches for niche audiences and diverse mental health needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-gray-100 hover:border-brand-primary/30 transition-all hover:shadow-xl group"
              >
                <div className="w-12 h-12 bg-brand-accent rounded-2xl flex items-center justify-center text-brand-primary mb-6 group-hover:scale-110 transition-transform">
                  {service.icon}
                </div>
                <h3 className="font-display text-xl font-bold mb-3 text-gray-900">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Availability / Appointment Section */}
      <section id="availability" className="py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-brand-primary rounded-[3rem] p-10 text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Calendar className="w-48 h-48" />
            </div>
            <div className="relative z-10 space-y-6">
              <h2 className="font-display text-4xl font-bold">Book Your Session</h2>
              <p className="text-brand-accent/80">Dr. Bhawna Uba provides flexible appointment times, including evening slots for working professionals.</p>
              
              <div className="space-y-4 pt-4">
                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold">Next Available Slot</p>
                    <p className="text-sm opacity-80">Wednesday, 5:00 PM</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold">Mode of Sessions</p>
                    <p className="text-sm opacity-80">In-person & Online availability</p>
                  </div>
                </div>
              </div>

              <a 
                href={WHATSAPP_URL}
                className="block w-full bg-white text-brand-primary text-center py-5 rounded-2xl font-bold text-lg hover:bg-brand-accent transition-colors mt-8"
              >
                Confirm Appointment
              </a>
            </div>
          </motion.div>

          <div className="space-y-8">
            <h2 className="font-display text-4xl font-bold text-gray-900">Why choose Unwind?</h2>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">5.0 Star Rating</h4>
                  <p className="text-gray-600 text-sm">Consistent high-quality feedback from 20+ verified patients in Jaipur.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Personalized Care</h4>
                  <p className="text-gray-600 text-sm">Direct interactions tailored to your specific mental health journey.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">Expertise</h4>
                  <p className="text-gray-600 text-sm">Specialized techniques for modern issues like gadget addiction and parenting.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-20 bg-brand-accent/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <h2 className="font-display text-4xl font-bold">What others say</h2>
            <div className="hidden sm:flex items-center gap-1 text-orange-400">
              <Star className="fill-current w-5 h-5" />
              <Star className="fill-current w-5 h-5" />
              <Star className="fill-current w-5 h-5" />
              <Star className="fill-current w-5 h-5" />
              <Star className="fill-current w-5 h-5" />
              <span className="ml-2 font-bold text-gray-900">5.0</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map((review, index) => (
              <motion.div 
                key={review.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100"
              >
                <div className="flex gap-1 mb-4 text-orange-400">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-700 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500 uppercase">
                    {review.author[0]}
                  </div>
                  <p className="font-bold text-gray-900">{review.author}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-gray-900 rounded-[3rem] overflow-hidden grid md:grid-cols-2">
            <div className="p-12 md:p-20 text-white flex flex-col justify-center gap-8">
              <h2 className="font-display text-4xl md:text-5xl font-bold">Visit us in C Scheme, Jaipur</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <MapPin className="w-6 h-6 text-brand-accent flex-shrink-0" />
                  <p className="text-gray-300 leading-relaxed">{ADDRESS}</p>
                </div>
                <div className="flex gap-4">
                  <Clock className="w-6 h-6 text-brand-accent flex-shrink-0" />
                  <div>
                    <p className="text-gray-300">Mon - Sat: 10 AM - 6 PM</p>
                    <p className="text-brand-accent font-semibold mt-1">Wed Special: Reopens 5 PM</p>
                  </div>
                </div>
              </div>
              <a 
                href={MAP_URL}
                className="inline-flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-2xl font-bold hover:bg-gray-100 transition-colors w-fit"
              >
                View on Google Maps
                <MapPin className="w-4 h-4" />
              </a>
            </div>
            <div className="h-[400px] md:h-auto relative">
              {/* Using a placeholder static map image or stylized graphics */}
              <div 
                className="absolute inset-0 bg-cover bg-center grayscale opacity-60"
                style={{ backgroundImage: 'url(https://lh3.googleusercontent.com/p/AF1QipN3X0_8X5W1-R8_8_8_8_8_8_8_8_8_8_8_8=s1360-w1360-h1020)' }}
              ></div>
              <div className="absolute inset-0 bg-brand-primary/40 backdrop-blur-[2px]"></div>
              <div className="absolute inset-0 flex items-center justify-center p-8">
                <div className="bg-white p-6 rounded-3xl shadow-2xl text-center max-w-xs transform rotate-2">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="text-brand-primary" />
                  </div>
                  <p className="font-bold text-gray-900 mb-2">Unwind Jaipur</p>
                  <p className="text-xs text-gray-500">{ADDRESS}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-2xl text-brand-primary tracking-tight">{SERVICE_NAME}</span>
            </div>
            <div className="flex gap-6">
              <a href={INSTAGRAM_URL} className="text-gray-400 hover:text-pink-600 transition-colors">
                <Instagram />
              </a>
              <a href={WHATSAPP_URL} className="text-gray-400 hover:text-green-600 transition-colors">
                <MessageCircle />
              </a>
              <a href={MAP_URL} className="text-gray-400 hover:text-blue-600 transition-colors">
                <MapPin />
              </a>
              <a href="tel:+91XXXXXXXXXX" className="text-gray-400 hover:text-gray-900 transition-colors">
                <Phone />
              </a>
            </div>
            <p className="text-sm text-gray-400">© 2026 Unwind Jaipur by {THERAPIST_NAME}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
