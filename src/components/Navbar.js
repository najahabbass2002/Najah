// Navbar.js
// شريط التنقل العلوي للموقع - يحتوي على روابط الصفحات الأساسية والشعار
// responsive مع قائمة منسدلة للأجهزة المحمولة

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, X, Home as HomeIcon } from 'lucide-react';
import '../styles/Navbar.css';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const navigateTo = (path) => {
    navigate(path);
    setIsMenuOpen(false);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo/Brand */}
        <div className="navbar-brand" onClick={() => navigateTo('/')}>
          <HomeIcon className="navbar-brand-icon" />
          <div className="navbar-brand-text">
            <h1 className="navbar-title">نبضهم حجرُ الأساس</h1>
            <p className="navbar-subtitle">من دمهم نُعيد الحياة</p>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="navbar-menu-desktop">
          <button className="navbar-link" onClick={() => navigateTo('/')}>
            الرئيسية
          </button>
          <button className="navbar-link" onClick={() => scrollToSection('about')}>
            عن المشروع
          </button>
          <button className="navbar-link" onClick={() => scrollToSection('statistics')}>
            الإحصائيات
          </button>
          <button className="navbar-link" onClick={() => navigateTo('/manager')}>
            مدراء
          </button>
          <button className="navbar-link" onClick={() => navigateTo('/company')}>
            مهندس
          </button>
        </div>

        {/* CTA Buttons Desktop */}
        <div className="navbar-cta-desktop">
          <button className="navbar-cta-button" onClick={() => navigateTo('/user')}>
            ابدأ الآن
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="navbar-menu-toggle" onClick={toggleMenu}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="navbar-menu-mobile">
          <button className="navbar-link-mobile" onClick={() => navigateTo('/')}>
            الرئيسية
          </button>
          <button className="navbar-link-mobile" onClick={() => scrollToSection('about')}>
            عن المشروع
          </button>
          <button className="navbar-link-mobile" onClick={() => scrollToSection('statistics')}>
            الإحصائيات
          </button>
          <button className="navbar-link-mobile" onClick={() => navigateTo('/manager')}>
            مدراء
          </button>
          <button className="navbar-link-mobile" onClick={() => navigateTo('/company')}>
            مهندس
          </button>
          <button className="navbar-cta-button-mobile" onClick={() => navigateTo('/user')}>
            ابدأ الآن
          </button>
        </div>
      )}
    </nav>
  );
}