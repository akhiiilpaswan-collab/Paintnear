import { useState, ChangeEvent } from 'react';
import { motion } from 'motion/react';
import { Camera, Video, FileText, CheckCircle, UploadCloud, MapPin, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CustomerDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'new-requirement'>('overview');
  
  return (
    <div className="flex-grow bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Dashboard Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900">My Dashboard</h1>
            <p className="text-slate-500 mt-1">Manage your painting projects and quotes.</p>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setActiveTab('overview')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${activeTab === 'overview' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
            >
              Overview
            </button>
            <button 
              onClick={() => setActiveTab('new-requirement')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${activeTab === 'new-requirement' ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/20' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
            >
              Post New Requirement
            </button>
          </div>
        </div>

        {activeTab === 'overview' ? <DashboardOverview /> : <NewRequirementForm onCancel={() => setActiveTab('overview')} />}
        
      </div>
    </div>
  );
}

function DashboardOverview() {
  return (
    <div className="grid lg:grid-cols-3 gap-8">
      {/* Main Content Area */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Active Project Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900">Active Project</h2>
            <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
              In Progress
            </span>
          </div>
          
          <div className="flex flex-col md:flex-row gap-6">
            <img 
              src="https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80" 
              alt="Project" 
              className="w-full md:w-48 h-32 object-cover rounded-xl"
            />
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-slate-900">3BHK Apartment Painting</h3>
              <p className="text-sm text-slate-500 mt-1 flex items-center gap-1">
                <MapPin className="w-4 h-4" /> Andheri West, Mumbai
              </p>
              
              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                    A
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Amit Constructions</p>
                    <p className="text-xs text-slate-500">Verified Contractor</p>
                  </div>
                </div>
                <Link to="/projects/1" className="text-orange-500 text-sm font-medium hover:text-orange-600">
                  View Details
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Quotes */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-6">Recent Quotes</h2>
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl hover:border-orange-200 transition-colors cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">Exterior Painting - Villa</p>
                    <p className="text-sm text-slate-500">Quote received {i} days ago</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">₹1,20,000</p>
                  <span className="text-xs font-medium text-orange-500">Action Required</span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm text-center">
          <div className="w-24 h-24 bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-display font-bold">
            KV
          </div>
          <h3 className="text-lg font-bold text-slate-900">Karan Verma</h3>
          <p className="text-sm text-slate-500 mb-6">+91 98765 43210</p>
          <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-6">
            <div>
              <p className="text-2xl font-bold text-slate-900">3</p>
              <p className="text-xs text-slate-500 font-medium">Projects</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">2</p>
              <p className="text-xs text-slate-500 font-medium">Active Quotes</p>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-4">Quick Links</h3>
          <ul className="space-y-3">
            <li><Link to="/messages" className="text-sm text-slate-600 hover:text-orange-500">Messages (2 unread)</Link></li>
            <li><Link to="/payments" className="text-sm text-slate-600 hover:text-orange-500">Payment History</Link></li>
            <li><Link to="/support" className="text-sm text-slate-600 hover:text-orange-500">Contact Support</Link></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

function NewRequirementForm({ onCancel }: { onCancel: () => void }) {
  const [images, setImages] = useState<string[]>([]);
  
  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    // Mock upload
    if (e.target.files && e.target.files.length > 0) {
      const newImages = Array.from(e.target.files).map((_, i) => `https://images.unsplash.com/photo-1562663474-6cbb3eaa4d14?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80&rand=${Math.random()}`);
      setImages([...images, ...newImages].slice(0, 5));
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm max-w-4xl mx-auto"
    >
      <h2 className="text-2xl font-display font-bold text-slate-900 mb-8 border-b border-slate-100 pb-4">Post Painting Requirement</h2>
      
      <form className="space-y-8">
        
        {/* Project Type */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-3">What needs painting?</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Interior', 'Exterior', 'Commercial', 'Other'].map((type) => (
              <label key={type} className="cursor-pointer">
                <input type="radio" name="project_type" className="peer sr-only" defaultChecked={type === 'Interior'} />
                <div className="px-4 py-3 rounded-xl border border-slate-200 text-center font-medium text-sm text-slate-600 peer-checked:bg-orange-50 peer-checked:border-orange-500 peer-checked:text-orange-700 transition-all hover:bg-slate-50">
                  {type}
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-3">Project Description</label>
          <textarea 
            rows={4} 
            placeholder="Describe your project (e.g., I need 2 bedrooms and a living room painted. The walls are currently white...)"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all resize-none"
          ></textarea>
        </div>

        {/* Media Upload */}
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-3 flex items-center justify-between">
            <span>Upload Photos & Videos</span>
            <span className="text-xs font-normal text-slate-500">Max 5 files (Images/Videos)</span>
          </label>
          
          <div className="border-2 border-dashed border-slate-200 rounded-2xl p-8 text-center hover:bg-slate-50 transition-colors relative cursor-pointer">
            <input 
              type="file" 
              multiple 
              accept="image/*,video/*" 
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              onChange={handleFileUpload}
            />
            <div className="w-12 h-12 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto mb-4">
              <UploadCloud className="w-6 h-6" />
            </div>
            <p className="font-medium text-slate-700">Click to upload or drag & drop</p>
            <p className="text-xs text-slate-500 mt-1">SVG, PNG, JPG, MP4 or GIF (max. 50MB)</p>
          </div>
          
          {/* Preview */}
          {images.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4 mt-4">
              {images.map((src, idx) => (
                <div key={idx} className="relative aspect-square rounded-xl overflow-hidden group">
                  <img src={src} alt="Upload preview" className="w-full h-full object-cover" />
                  <button type="button" onClick={() => setImages(images.filter((_, i) => i !== idx))} className="absolute top-2 right-2 w-6 h-6 bg-black/50 hover:bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
        
        {/* Location & Schedule */}
        <div className="grid md:grid-cols-2 gap-6">
           <div>
             <label className="block text-sm font-semibold text-slate-900 mb-3">Service Location</label>
             <input type="text" placeholder="Enter full address or ZIP code" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all" />
           </div>
           <div>
             <label className="block text-sm font-semibold text-slate-900 mb-3">Preferred Start Date</label>
             <select className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition-all appearance-none bg-white">
               <option>As soon as possible</option>
               <option>Within 1 week</option>
               <option>Within 1 month</option>
               <option>Flexible</option>
             </select>
           </div>
        </div>
        
        {/* Submit */}
        <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
          <p className="text-sm text-slate-500 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            No obligation. Free quotes.
          </p>
          <button type="button" onClick={onCancel} className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-xl font-semibold shadow-lg shadow-orange-500/30 transition-all">
            Submit Requirement
          </button>
        </div>

      </form>
    </motion.div>
  );
}
