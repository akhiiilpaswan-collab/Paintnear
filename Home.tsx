import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, MapPin, CheckCircle, Paintbrush, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

const STATS = [
  { label: 'Verified Contractors', value: '1,500+' },
  { label: 'Top Indian Cities', value: '25+' },
  { label: 'Projects Completed', value: '10k+' },
  { label: 'Average Rating', value: '4.8/5' },
];

export default function Home() {
  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-orange-500/10 rounded-full blur-3xl -z-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            
            {/* Hero Content */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-100 text-orange-700 font-medium text-sm mb-6 border border-orange-200">
                <ShieldCheck className="w-4 h-4" />
                <span>#1 Trusted Painting Platform</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl font-display font-bold text-slate-900 leading-tight mb-6">
                Book Trusted <span className="text-orange-500">Painters</span> Near You
              </h1>
              
              <p className="text-lg text-slate-600 mb-10 leading-relaxed max-w-xl">
                Compare quotes from verified painters, see their real before & after work, track your job live, and pay only when you're satisfied.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/get-quote"
                  className="bg-orange-500 text-white hover:bg-orange-600 px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2"
                >
                  Get Free Quote
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/careers"
                  className="bg-white text-slate-900 hover:bg-slate-50 border border-slate-200 px-8 py-4 rounded-full font-semibold text-lg transition-all flex items-center justify-center gap-2"
                >
                  <Paintbrush className="w-5 h-5" />
                  Become a Painter
                </Link>
              </div>
              
              <div className="mt-10 flex items-center gap-4 text-sm text-slate-500 font-medium">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" className="w-8 h-8 rounded-full border-2 border-white" />
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                  <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                  <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                  <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                  <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                  <span className="text-slate-900 ml-1">4.8</span>
                  <span>(12k+ reviews)</span>
                </div>
              </div>
            </motion.div>
            
            {/* Hero Image / UI Mockup */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white border border-slate-100 p-2">
                <img 
                  src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                  alt="Painter working" 
                  className="rounded-2xl w-full h-[600px] object-cover"
                />
                
                {/* Floating UI Element 1 */}
                <div className="absolute top-10 -left-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-100 animate-bounce" style={{ animationDuration: '3s' }}>
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Job Completed</p>
                    <p className="text-xs text-slate-500">Living Room Painting</p>
                  </div>
                </div>
                
                {/* Floating UI Element 2 */}
                <div className="absolute bottom-20 -right-10 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-100 animate-bounce" style={{ animationDuration: '4s' }}>
                  <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">A</div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Amit Constructions - Pro</p>
                    <div className="flex items-center gap-1 mt-1">
                      <Star className="w-3 h-3 fill-orange-400 text-orange-400" />
                      <span className="text-xs font-medium">4.9</span>
                      <span className="text-xs text-slate-500 ml-1">Arriving in 15 mins</span>
                    </div>
                  </div>
                </div>
                
                {/* Video Play Button */}
                <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white/90 backdrop-blur rounded-full flex items-center justify-center shadow-2xl text-orange-500 hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 ml-1 fill-current" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-slate-900 text-white py-20 border-y border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-x divide-slate-800">
            {STATS.map((stat, index) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`text-center ${index !== 0 ? 'pl-8' : ''}`}
              >
                <div className="text-4xl lg:text-5xl font-display font-bold text-orange-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-slate-400 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Short Services Preview (To make it feel like a real landing page) */}
      <section className="py-24 bg-slate-50">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Our Services</h2>
              <p className="text-slate-600">Professional painting services tailored to your needs.</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8">
               {[
                 { title: 'Interior Painting', img: 'https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', path: '/services/interior' },
                 { title: 'Exterior Painting', img: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', path: '/services/exterior' },
                 { title: 'Commercial Painting', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80', path: '/services/commercial' },
               ].map((service, i) => (
                 <Link key={i} to={service.path} className="group relative rounded-3xl overflow-hidden bg-white shadow-xl shadow-slate-200/40">
                   <div className="aspect-[4/3] overflow-hidden">
                     <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                   </div>
                   <div className="p-6">
                     <h3 className="text-xl font-bold text-slate-900 mb-2 flex items-center justify-between">
                       {service.title}
                       <ArrowRight className="w-5 h-5 text-orange-500 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                     </h3>
                   </div>
                 </Link>
               ))}
            </div>
         </div>
      </section>

    </div>
  );
}
