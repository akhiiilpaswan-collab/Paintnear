import { useState } from 'react';
import { motion } from 'motion/react';
import { Users, HardHat, MapPin, CheckCircle, IndianRupee, Plus, Activity, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ContractorDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'labour' | 'sites'>('overview');

  return (
    <div className="flex-grow bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-display font-bold text-slate-900 flex items-center gap-3">
              <HardHat className="w-8 h-8 text-orange-500" />
              Contractor Portal
            </h1>
            <p className="text-slate-500 mt-1">Manage your sites, labour attendance, and payments.</p>
          </div>
          <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-slate-200 shadow-sm overflow-x-auto">
            {['overview', 'labour', 'sites'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`px-4 py-2 rounded-lg font-medium text-sm capitalize transition-all whitespace-nowrap ${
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

        {activeTab === 'overview' && <ContractorOverview />}
        {activeTab === 'labour' && <LabourManagement />}
        {activeTab === 'sites' && <ActiveSites />}
        
      </div>
    </div>
  );
}

function ContractorOverview() {
  const stats = [
    { label: 'Active Sites', value: '4', icon: MapPin, color: 'text-blue-500', bg: 'bg-blue-100' },
    { label: 'Total Labourers', value: '24', icon: Users, color: 'text-orange-500', bg: 'bg-orange-100' },
    { label: 'Present Today', value: '22', icon: CheckCircle, color: 'text-green-500', bg: 'bg-green-100' },
    { label: 'Weekly Payout', value: '₹45,000', icon: IndianRupee, color: 'text-purple-500', bg: 'bg-purple-100' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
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
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6 flex justify-between items-center">
            Today's Attendance
            <button className="text-sm text-orange-500 hover:text-orange-600 font-medium">Mark All Present</button>
          </h2>
          <div className="space-y-4">
            {['Ramesh Kumar', 'Suresh Singh', 'Amit Patel', 'Vikash Sharma'].map((name, i) => (
              <div key={i} className="flex items-center justify-between p-3 border border-slate-100 rounded-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center text-slate-600 font-bold">
                    {name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-slate-900">{name}</p>
                    <p className="text-xs text-slate-500">Site: Andheri East, Mumbai</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-lg hover:bg-green-200">Present</button>
                  <button className="px-3 py-1 bg-red-100 text-red-700 text-xs font-bold rounded-lg hover:bg-red-200">Absent</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-6">Upcoming Payments</h2>
          <div className="space-y-4">
            {[
              { site: 'Bandra West Villa', due: 'Tomorrow', amount: '₹12,500' },
              { site: 'Koramangala Office', due: 'In 3 Days', amount: '₹34,000' },
            ].map((payment, i) => (
              <div key={i} className="flex items-center justify-between p-4 border border-slate-100 rounded-xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                    <IndianRupee className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{payment.site}</p>
                    <p className="text-sm text-orange-500 font-medium">Due: {payment.due}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-900">{payment.amount}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function LabourManagement() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-slate-900">My Labour Force</h2>
        <div className="flex gap-3 w-full sm:w-auto">
          <input 
            type="text" 
            placeholder="Search labourer..." 
            className="px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-orange-500 w-full sm:w-64"
          />
          <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 hover:bg-slate-800 whitespace-nowrap">
            <Plus className="w-4 h-4" /> Add New
          </button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-sm">
              <th className="p-4 font-medium">Name & Phone</th>
              <th className="p-4 font-medium">Skill Level</th>
              <th className="p-4 font-medium">Daily Wage</th>
              <th className="p-4 font-medium">Current Site</th>
              <th className="p-4 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm">
            {[
              { name: 'Ramesh Kumar', phone: '+91 9876543210', skill: 'Master Painter', wage: '₹800', site: 'Andheri East', status: 'Active' },
              { name: 'Suresh Singh', phone: '+91 9876543211', skill: 'Helper', wage: '₹500', site: 'Andheri East', status: 'Active' },
              { name: 'Amit Patel', phone: '+91 9876543212', skill: 'Texture Expert', wage: '₹1000', site: 'Bandra West', status: 'On Leave' },
            ].map((labour, i) => (
              <tr key={i} className="hover:bg-slate-50">
                <td className="p-4">
                  <p className="font-semibold text-slate-900">{labour.name}</p>
                  <p className="text-xs text-slate-500">{labour.phone}</p>
                </td>
                <td className="p-4 text-slate-600">{labour.skill}</td>
                <td className="p-4 font-medium text-slate-900">{labour.wage}</td>
                <td className="p-4 text-slate-600">{labour.site}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-xs font-semibold
                    ${labour.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}
                  `}>
                    {labour.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}

function ActiveSites() {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[
        { name: '3BHK Flat Painting', address: 'Andheri East, Mumbai', progress: 65, labourCount: 4, deadline: '12 Oct, 2026' },
        { name: 'Office Exterior', address: 'Bandra West, Mumbai', progress: 30, labourCount: 8, deadline: '25 Oct, 2026' },
        { name: 'Villa Renovation', address: 'Whitefield, Bangalore', progress: 90, labourCount: 5, deadline: '02 Nov, 2026' },
      ].map((site, i) => (
        <div key={i} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-bold text-lg text-slate-900">{site.name}</h3>
              <p className="text-sm text-slate-500 flex items-center gap-1 mt-1">
                <MapPin className="w-3 h-3" /> {site.address}
              </p>
            </div>
            <span className="bg-orange-100 text-orange-700 font-bold text-xs px-2 py-1 rounded-lg">
              {site.progress}%
            </span>
          </div>
          
          <div className="w-full bg-slate-100 h-2 rounded-full mb-6">
            <div className="bg-orange-500 h-2 rounded-full" style={{ width: `${site.progress}%` }}></div>
          </div>
          
          <div className="flex justify-between items-center border-t border-slate-100 pt-4">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <Users className="w-4 h-4" /> {site.labourCount} Assigned
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-600">
              <Calendar className="w-4 h-4" /> {site.deadline}
            </div>
          </div>
        </div>
      ))}
    </motion.div>
  );
}
