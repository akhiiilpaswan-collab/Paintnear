import { useState, FormEvent } from 'react';
import { motion } from 'motion/react';
import { Paintbrush, ArrowRight, Lock, Mail, Phone } from 'lucide-react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [authMethod, setAuthMethod] = useState<'phone' | 'email'>('phone');
  const [role, setRole] = useState<'customer' | 'contractor' | 'admin'>('customer');
  
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleRoleSelect = (selectedRole: 'customer' | 'contractor' | 'admin') => {
    setRole(selectedRole);
    if (selectedRole === 'admin') {
      setIsLogin(true); // Admins can only login
      setAuthMethod('email');
      setEmail('admin@paintnear.in');
      setPassword('admin123');
    } else if (selectedRole === 'contractor') {
      setAuthMethod('email');
      setEmail('contractor@paintnear.in');
      setPassword('pro123');
    } else {
      setAuthMethod('email');
      setEmail('user@paintnear.in');
      setPassword('user123');
    }
  };
  
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Mock Authentication Logic based on requested demo accounts
    if (email === 'admin@paintnear.in' && password === 'admin123') {
      navigate('/dashboard/admin');
      return;
    }
    
    if (role === 'contractor' || (email === 'contractor@paintnear.in' && password === 'pro123')) {
      navigate('/dashboard/contractor');
      return;
    }
    
    // Default fallback to customer dashboard
    navigate('/dashboard/customer');
  };

  return (
    <div className="flex-grow flex flex-col md:flex-row bg-white min-h-screen">
      {/* Visual Section */}
      <div className="hidden md:flex md:w-1/2 bg-slate-900 text-white flex-col justify-center px-12 lg:px-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full">
           <img 
              src="https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Background" 
              className="w-full h-full object-cover opacity-20"
           />
        </div>
        <div className="relative z-10 max-w-lg">
          <Link to="/" className="flex items-center gap-2 mb-12">
            <div className="bg-orange-500 text-white p-2 rounded-lg">
              <Paintbrush className="w-6 h-6" />
            </div>
            <span className="font-display font-bold text-3xl tracking-tight">
              PaintNear
            </span>
          </Link>
          <h2 className="text-4xl lg:text-5xl font-display font-bold leading-tight mb-6">
            India's Most Trusted <br />
            <span className="text-orange-500">Painting Network.</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed mb-8">
            {role === 'customer' 
              ? 'Join thousands of homeowners across India who have found trusted painters for their projects.' 
              : 'Grow your painting business, manage your labour force, and get verified leads across top Indian cities.'}
          </p>
          
          {/* Demo Credentials Cheat Sheet */}
          <div className="bg-slate-800/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-700">
            <h3 className="text-orange-400 font-bold mb-3 text-sm uppercase tracking-wider">Demo Credentials</h3>
            <div className="space-y-2 text-sm font-mono text-slate-300">
              <p><strong className="text-white">Admin:</strong> admin@paintnear.in / admin123</p>
              <p><strong className="text-white">Contractor:</strong> contractor@paintnear.in / pro123</p>
              <p><strong className="text-white">Customer:</strong> user@paintnear.in / user123</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-8 lg:p-24 overflow-y-auto">
        <div className="max-w-md w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            key={isLogin ? 'login' : 'register'}
          >
            <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">
              {isLogin ? 'Welcome back' : 'Create an account'}
            </h1>
            <p className="text-slate-500 mb-8">
              {isLogin ? 'Please enter your details to sign in.' : 'Join PaintNear today to get started.'}
            </p>

            {/* Role Toggle */}
            <div className="flex p-1 bg-slate-100 rounded-xl mb-6">
              <button
                type="button"
                onClick={() => handleRoleSelect('customer')}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${role === 'customer' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Customer
              </button>
              <button
                type="button"
                onClick={() => handleRoleSelect('contractor')}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${role === 'contractor' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Contractor
              </button>
              <button
                type="button"
                onClick={() => handleRoleSelect('admin')}
                className={`flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${role === 'admin' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Admin
              </button>
            </div>

            {/* Auth Method Toggle */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setAuthMethod('phone')}
                className={`flex items-center justify-center gap-2 flex-1 py-2.5 rounded-xl border font-medium text-sm transition-all ${authMethod === 'phone' ? 'border-orange-500 text-orange-600 bg-orange-50' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                <Phone className="w-4 h-4" /> Phone
              </button>
              <button
                onClick={() => setAuthMethod('email')}
                className={`flex items-center justify-center gap-2 flex-1 py-2.5 rounded-xl border font-medium text-sm transition-all ${authMethod === 'email' ? 'border-orange-500 text-orange-600 bg-orange-50' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
              >
                <Mail className="w-4 h-4" /> Email
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                    required
                  />
                </div>
              )}

              {authMethod === 'phone' ? (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Phone Number</label>
                  <div className="flex">
                    <span className="inline-flex items-center px-4 rounded-l-xl border border-r-0 border-slate-200 bg-slate-50 text-slate-700 font-bold">
                      +91
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="98765 43210"
                      className="flex-1 block w-full px-4 py-3 rounded-r-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all font-medium tracking-wide"
                      required
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                    required
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1.5">Password</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                    <Lock className="w-5 h-5" />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all"
                    required
                  />
                </div>
                {isLogin && (
                  <div className="text-right mt-2">
                    <a href="#" className="text-sm font-medium text-orange-500 hover:text-orange-600">Forgot password?</a>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3.5 px-4 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-500/30 mt-6"
              >
                {isLogin ? 'Sign In' : 'Create Account'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </form>
            
            <div className="mt-8 text-center text-sm">
              {role !== 'admin' && (
                <>
                  <span className="text-slate-500">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                  </span>
                  <button 
                    type="button"
                    onClick={() => setIsLogin(!isLogin)}
                    className="text-orange-500 font-bold hover:underline ml-1"
                  >
                    {isLogin ? 'Register now' : 'Sign in instead'}
                  </button>
                </>
              )}
            </div>
            
            <div className="mt-8 text-center text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
              By continuing, you agree to PaintNear's <Link to="/terms" className="text-slate-600 hover:underline">Terms of Service</Link> and <Link to="/privacy" className="text-slate-600 hover:underline">Privacy Policy</Link>.
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
