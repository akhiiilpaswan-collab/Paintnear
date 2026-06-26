import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Briefcase, FileText, Activity, Shield, CheckCircle, XCircle, MoreVertical, LogIn, Mail, Phone, MapPin } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'projects'>('overview');

  return (
    <div className="flex-grow bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900 flex items-center gap-3">
              <Shield className="w-8 h-8 text-orange-500" />
              Admin Portal
            </h1>
            <p className="text-slate-500 mt-1">Manage users, projects, and platform settings.</p>
          </div>
          <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shadow-sm">
            {['overview', 'users', 'projects'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-4 py-2 rounded-lg font-medium text-sm capitalize transition-all ${
                  activeTab === tab 
                    ? 'bg-slate-900 text-white shadow-md' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'overview' && <OverviewTab />}
        {activeTab === 'users' && <UsersTab />}
        {activeTab === 'projects' && <ProjectsTab />}
        
      </div>
    </div>
  );
}

function OverviewTab() {
  const stats = [
    { label: 'Total Users (India)', value: '12,450', icon: Users, color: 'text-blue-500', bg: 'bg-blue-100' },
    { label: 'Verified Contractors', value: '1,230', icon: Briefcase, color: 'text-orange-500', bg: 'bg-orange-100' },
    { label: 'Active Projects', value: '842', icon: Activity, color: 'text-green-500', bg: 'bg-green-100' },
    { label: 'Platform Volume', value: '₹2.4 Cr', icon: FileText, color: 'text-purple-500', bg: 'bg-purple-100' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${stat.bg} ${stat.color}`}>
              <stat.icon className="w-7 h-7" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Recent Activity</h2>
          <div className="space-y-4">
            {[
              { text: 'New contractor registered: Amit Constructions', time: '5 mins ago', type: 'user' },
              { text: 'Project #492 completed in Delhi', time: '1 hour ago', type: 'project' },
              { text: 'New quote submitted for ₹1,20,000', time: '2 hours ago', type: 'quote' },
              { text: 'Neha Sharma left a 5-star review', time: '3 hours ago', type: 'review' },
            ].map((activity, i) => (
              <div key={i} className="flex items-start gap-4 pb-4 border-b border-slate-50 last:border-0 last:pb-0">
                <div className="w-2 h-2 rounded-full bg-orange-500 mt-2 shrink-0"></div>
                <div>
                  <p className="text-sm font-medium text-slate-800">{activity.text}</p>
                  <p className="text-xs text-slate-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Approvals */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6 flex items-center justify-between">
            Pending KYC Approvals
            <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full">3 New</span>
          </h2>
          <div className="space-y-4">
            {[
              { id: 'C-4091', name: 'Ramesh Painters', type: 'Aadhar/PAN Verification' },
              { id: 'C-4092', name: 'Elite Decorators', type: 'GST Verification' },
              { id: 'C-4093', name: 'Suresh Works', type: 'Address Verification' }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center font-bold text-slate-600">
                    {item.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-slate-900">{item.name}</p>
                    <p className="text-xs text-slate-500">{item.type}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors">
                    <CheckCircle className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                    <XCircle className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function UsersTab() {
  const navigate = useNavigate();

  const handleImpersonate = (role: string) => {
    if (role === 'Contractor') navigate('/dashboard/contractor');
    else navigate('/dashboard/customer');
  };

  const users = [
    { name: 'Karan Malhotra', role: 'Customer', status: 'Active', email: 'karan@example.com', phone: '+91 9876543210', location: 'Mumbai, MH', spent: '₹45,000' },
    { name: 'Amit Constructions', role: 'Contractor', status: 'Verified', email: 'amit@build.in', phone: '+91 9123456780', location: 'Delhi, DL', spent: '₹0' },
    { name: 'Priya Patel', role: 'Customer', status: 'Active', email: 'priya@example.com', phone: '+91 9988776655', location: 'Ahmedabad, GJ', spent: '₹1,20,000' },
    { name: 'Ravi Verma', role: 'Customer', status: 'Suspended', email: 'ravi@example.com', phone: '+91 9898989898', location: 'Pune, MH', spent: '₹5,000' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
          <h2 className="text-lg font-bold text-slate-900">User Directory</h2>
          <input 
            type="text" 
            placeholder="Search by name, email, or phone (India)..." 
            className="w-full sm:w-80 px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-orange-500"
          />
        </div>
        
        <div className="grid grid-cols-1 divide-y divide-slate-100">
          {users.map((user, i) => (
            <div key={i} className="p-6 hover:bg-slate-50 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              
              <div className="flex gap-4 items-start lg:w-1/3">
                <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-lg shrink-0 mt-1">
                  {user.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                    {user.name}
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider
                      ${user.role === 'Contractor' ? 'bg-purple-100 text-purple-700' : 'bg-slate-100 text-slate-700'}
                    `}>
                      {user.role}
                    </span>
                  </h3>
                  <div className="mt-1 space-y-1">
                    <p className="text-sm text-slate-500 flex items-center gap-2"><Mail className="w-3.5 h-3.5" /> {user.email}</p>
                    <p className="text-sm text-slate-500 flex items-center gap-2"><Phone className="w-3.5 h-3.5" /> {user.phone}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 lg:w-1/3 border-l border-slate-100 pl-6">
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Location</p>
                  <p className="text-sm font-medium text-slate-900 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-slate-400" /> {user.location}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Total Spent</p>
                  <p className="text-sm font-bold text-slate-900">{user.spent}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1">Account Status</p>
                  <span className={`inline-block px-2 py-0.5 rounded-md text-xs font-bold
                    ${user.status === 'Active' || user.status === 'Verified' ? 'bg-green-100 text-green-700' : ''}
                    ${user.status === 'Suspended' ? 'bg-red-100 text-red-700' : ''}
                  `}>
                    {user.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 lg:justify-end lg:w-1/3 pt-4 lg:pt-0 border-t lg:border-t-0 border-slate-100">
                <button 
                  onClick={() => handleImpersonate(user.role)}
                  className="flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium rounded-lg transition-colors shadow-sm"
                >
                  <LogIn className="w-4 h-4" /> Login as User
                </button>
                <button className="p-2 border border-slate-200 hover:bg-slate-100 text-slate-600 rounded-lg transition-colors">
                  <MoreVertical className="w-4 h-4" />
                </button>
              </div>
              
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function ProjectsTab() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 text-center py-20">
      <Briefcase className="w-16 h-16 text-slate-300 mx-auto mb-4" />
      <h2 className="text-xl font-bold text-slate-900 mb-2">Projects Management (India Region)</h2>
      <p className="text-slate-500 max-w-md mx-auto">
        View all active, completed, and pending projects across the platform. Detailed tracking interface is available here.
      </p>
    </motion.div>
  );
}
