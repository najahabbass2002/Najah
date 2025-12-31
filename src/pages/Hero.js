// Hero.js
// صفحة البوابة الرئيسية - تعرض ثلاثة أزرار للوصول السريع (متضرر، مدير، شركة تصليح)
// نقطة الدخول الأساسية للتنقل بين الأنظمة المختلفة في التطبيق

import { useNavigate } from 'react-router-dom';
import '../styles/Hero.css';

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero-section">
      {/* Background Image with Overlay */}
      <div className="hero-background">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="خلفية"
          className="hero-background-image"
        />
        <div className="hero-overlay"></div>
      </div>

      {/* Content */}
      <div className="hero-content">
        <div className="hero-inner">
          {/* Title */}
          <h1 className="hero-title">
            نبضهم حجرُ الأساس
          </h1>

          {/* Subtitle */}
          <p className="hero-subtitle">
            من دمهم نعيد الحياة
          </p>

          {/* Decorative Line */}
          <div className="hero-decorative-line">
            <div className="hero-line"></div>
            <div className="hero-diamond"></div>
            <div className="hero-line"></div>
          </div>

          {/* CTA Buttons */}
          <div className="hero-buttons">
            <button 
              className="hero-button"
              onClick={() => navigate('/user')}
            >
              متضرر
            </button>
            <button 
              className="hero-button"
              onClick={() => navigate('/manager')}
            >
              مدير
            </button>
            <button 
              className="hero-button"
              onClick={() => navigate('/company')}
            >
              شركة تصليح
            </button>
          </div>
        </div>
      </div>

      {/* Corner Accent */}
      <div className="hero-corner-accent-bottom"></div>
      <div className="hero-corner-accent-top"></div>
    </section>
  );
}