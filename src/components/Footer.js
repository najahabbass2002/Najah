// Footer.js
// تذييل الموقع - يحتوي على معلومات التواصل والروابط السريعة
// يظهر في أسفل جميع الصفحات الرئيسية

import { useNavigate } from 'react-router-dom';
import { Mail, Phone, MapPin, Home as HomeIcon, Facebook, Twitter, Instagram } from 'lucide-react';
import '../styles/Footer.css';

export default function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-section footer-brand">
          <div className="footer-logo">
            <HomeIcon className="footer-logo-icon" />
            <div>
              <h3 className="footer-brand-title">نبضهم حجرُ الأساس</h3>
              <p className="footer-brand-subtitle">من دمهم نُعيد الحياة</p>
            </div>
          </div>
          <p className="footer-description">
            نعمل معاً لإعادة بناء المنازل وإعادة الأمل لأصحابها، 
            بناءً على تضحيات شهدائنا الأبرار
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h4 className="footer-section-title">روابط سريعة</h4>
          <ul className="footer-links">
            <li>
              <button onClick={() => navigate('/')} className="footer-link">
                الرئيسية
              </button>
            </li>
            <li>
              <button onClick={() => {
                navigate('/');
                setTimeout(() => {
                  document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }} className="footer-link">
                عن المشروع
              </button>
            </li>
            <li>
              <button onClick={() => {
                navigate('/');
                setTimeout(() => {
                  document.getElementById('statistics')?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }} className="footer-link">
                الإحصائيات
              </button>
            </li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-section">
          <h4 className="footer-section-title">الخدمات</h4>
          <ul className="footer-links">
            <li>
              <button onClick={() => navigate('/user')} className="footer-link">
                للمتضررين
              </button>
            </li>
            <li>
              <button onClick={() => navigate('/manager')} className="footer-link">
                للمديرين
              </button>
            </li>
            <li>
              <button onClick={() => navigate('/company')} className="footer-link">
                للشركات
              </button>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h4 className="footer-section-title">تواصل معنا</h4>
          <ul className="footer-contact">
            <li className="footer-contact-item">
              <Mail className="footer-contact-icon" />
              <span>info@waadweltizam.org.lb</span>
            </li>
            <li className="footer-contact-item">
              <Phone className="footer-contact-icon" />
              <span dir="ltr">+961 81942069</span>
            </li>
            <li className="footer-contact-item">
              <MapPin className="footer-contact-icon" />
              <span>لبنان، بيروت</span>
            </li>
          </ul>
          
          {/* Social Media */}
          <div className="footer-social">
            <button className="footer-social-icon" aria-label="Facebook">
              <Facebook size={20} />
            </button>
            <button className="footer-social-icon" aria-label="Twitter">
              <Twitter size={20} />
            </button>
            <button className="footer-social-icon" aria-label="Instagram">
              <Instagram size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="footer-copyright">
            © 2025 نبضهم حجرُ الأساس. جميع الحقوق محفوظة.
          </p>
        </div>
      </div>
    </footer>
  );
}
