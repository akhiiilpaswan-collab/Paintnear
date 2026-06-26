/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Auth from './pages/Auth';
import CustomerDashboard from './pages/CustomerDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ContractorDashboard from './pages/ContractorDashboard';
import Pricing from './pages/Pricing';
import PlaceholderPage from './components/PlaceholderPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          
          {/* Main Pages */}
          <Route path="about" element={<PlaceholderPage title="About Us" />} />
          <Route path="services" element={<PlaceholderPage title="All Services" />} />
          <Route path="find-painters" element={<PlaceholderPage title="Find Painters" />} />
          <Route path="projects" element={<PlaceholderPage title="Projects" />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="blog" element={<PlaceholderPage title="Blog" />} />
          <Route path="blog/:id" element={<PlaceholderPage title="Blog Post" />} />
          <Route path="contact" element={<PlaceholderPage title="Contact Us" />} />
          
          {/* Service Detail Pages */}
          <Route path="services/interior" element={<PlaceholderPage title="Interior Painting" />} />
          <Route path="services/exterior" element={<PlaceholderPage title="Exterior Painting" />} />
          <Route path="services/wall-putty" element={<PlaceholderPage title="Wall Putty" />} />
          <Route path="services/texture-design" element={<PlaceholderPage title="Texture Design" />} />
          <Route path="services/waterproofing" element={<PlaceholderPage title="Waterproofing" />} />
          <Route path="services/wood-polish" element={<PlaceholderPage title="Wood Polish" />} />
          <Route path="services/metal-painting" element={<PlaceholderPage title="Metal Painting" />} />
          <Route path="services/commercial" element={<PlaceholderPage title="Commercial Painting" />} />
          <Route path="services/apartment" element={<PlaceholderPage title="Apartment Painting" />} />
          <Route path="services/office" element={<PlaceholderPage title="Office Painting" />} />
          <Route path="services/school" element={<PlaceholderPage title="School Painting" />} />
          <Route path="services/hospital" element={<PlaceholderPage title="Hospital Painting" />} />
          
          {/* Painter & Project Pages */}
          <Route path="painter/:id" element={<PlaceholderPage title="Painter Profile" />} />
          <Route path="gallery" element={<PlaceholderPage title="Gallery" />} />
          <Route path="before-after" element={<PlaceholderPage title="Before & After" />} />
          
          {/* Dashboards & Features */}
          <Route path="dashboard/customer" element={<CustomerDashboard />} />
          <Route path="dashboard/contractor" element={<ContractorDashboard />} />
          <Route path="dashboard/painter" element={<ContractorDashboard />} />
          <Route path="dashboard/admin" element={<AdminDashboard />} />
          <Route path="bookings" element={<PlaceholderPage title="Bookings" />} />
          <Route path="quotes" element={<PlaceholderPage title="Quotes" />} />
          <Route path="payments" element={<PlaceholderPage title="Payments" />} />
          <Route path="reviews" element={<PlaceholderPage title="Reviews" />} />
          <Route path="notifications" element={<PlaceholderPage title="Notifications" />} />
          <Route path="messages" element={<PlaceholderPage title="Messages" />} />
          
          {/* Customer Specific Actions */}
          <Route path="get-quote" element={<CustomerDashboard />} />
          <Route path="upload-photos" element={<CustomerDashboard />} />
          
          {/* Support & Legal */}
          <Route path="support" element={<PlaceholderPage title="Support Center" />} />
          <Route path="help" element={<PlaceholderPage title="Help Center" />} />
          <Route path="faq" element={<PlaceholderPage title="FAQ" />} />
          <Route path="privacy" element={<PlaceholderPage title="Privacy Policy" />} />
          <Route path="terms" element={<PlaceholderPage title="Terms & Conditions" />} />
          <Route path="refund" element={<PlaceholderPage title="Refund Policy" />} />
          
          {/* Company */}
          <Route path="careers" element={<PlaceholderPage title="Careers" />} />
          <Route path="investors" element={<PlaceholderPage title="Investors" />} />
          <Route path="press" element={<PlaceholderPage title="Press" />} />
          
          {/* Auth */}
          <Route path="login" element={<Auth />} />
          <Route path="register" element={<Auth />} />
          
          {/* Fallback */}
          <Route path="*" element={<PlaceholderPage title="404 - Page Not Found" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
