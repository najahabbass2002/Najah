import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import {  CheckCircle, Users, MapPin, Building, TrendingUp, Award, Heart, FileText, DollarSign } from 'lucide-react';
import '../styles/MainPage.css';

export default function MainPage() {
  const navigate = useNavigate();

  const statistics = [
    {
      icon: MapPin,
      number: '5',
      label: 'مراكز إقليمية',
      color: '#8B4513'
    },
    {
      icon: Users,
      number: '571',
      label: 'مهندس وعامل',
      color: '#8B0000'
    },
    {
      icon: Building,
      number: '405,478',
      label: 'وحدة منتشرة مكشوف عليها',
      color: '#FFD700'
    },
    {
      icon: FileText,
      number: '442',
      label: 'قرى ومربعات',
      color: '#D4A574'
    }
  ];

  const achievements = [
    {
      icon: CheckCircle,
      title: 'إصلاح شامل',
      description: 'تم إصلاح أكثر من 247 منزلاً بشكل كامل وإعادة أصحابها إليه',
      image: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=1200'
    },
    {
      icon: DollarSign,
      title: 'دعم مالي',
      description: 'تم توزيع شيكات بقيمة 1.25 مليون دولار لمساعدة العائلات المتضررة',
      image: 'https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?q=80&w=1200'
    },
    {
      icon: Heart,
      title: 'إعادة الأمل',
      description: 'أعدنا الأمل والحياة إلى أكثر من 500 عائلة متضررة',
      image: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?q=80&w=1200'
    }
  ];

  const testimonials = [
    {
      name: 'أحمد محمود',
      text: 'بفضل هذا المشروع، عدنا إلى منزلنا بعد أن فقدنا الأمل. شكراً من القلب',
      city: 'صور'
    },
    {
      name: 'فاطمة حسن',
      text: 'الدعم المالي الذي حصلنا عليه ساعدنا كثيراً في إعادة بناء حياتنا',
      city: 'النبطية'
    },
    {
      name: 'محمد عبدالله',
      text: 'فريق رائع ومتعاون، أعادوا لنا الأمل والحياة الكريمة',
      city: 'بنت جبيل'
    }
  ];

  return (
    <div className="main-page">
      <Navbar />

      {/* Hero Section */}
      <section className="main-hero">
        <div className="main-hero-overlay"></div>
        <div className="main-hero-content">
          <h1 className="main-hero-title">نبضهم حجرُ الأساس</h1>
          <p className="main-hero-subtitle">من دمهم نُعيد الحياة</p>
          <p className="main-hero-description">
            إتماما لمسيرة شهيدنا الأقدس والأسمى سماحة السّيد حسن نصرالله (قده)، تسعى جمعيّة مؤسسة جهاد البناء الإنمائيّة بجميع طواقمها وكوادرها إلى الكشف عن الأبنية المتضررة بوتيرة سريعة لإعادة أهلنا الصّامدين والمضحين إلى منازلهم.
          </p>
          <div className="main-hero-buttons">
            <button className="main-hero-button-primary" onClick={() => navigate('/user')}>
              ابدأ الآن
            </button>
            <button className="main-hero-button-secondary" onClick={() => {
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}>
              اعرف المزيد
            </button>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section id="statistics" className="main-statistics">
        <div className="main-container">
          <div className="main-section-header">
            <TrendingUp className="main-section-icon" />
            <h2 className="main-section-title">إنجازاتنا بالأرقام</h2>
            <p className="main-section-subtitle">نفخر بما حققناه معاً</p>
          </div>

          <div className="main-statistics-grid">
            {statistics.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="main-stat-card">
                  <div className="main-stat-icon" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
                    <Icon size={32} />
                  </div>
                  <h3 className="main-stat-number" style={{ color: stat.color }}>{stat.number}</h3>
                  <p className="main-stat-label">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="main-about">
        <div className="main-container">
          <div className="main-section-header">
            <Award className="main-section-icon" />
            <h2 className="main-section-title">عن المشروع</h2>
            <p className="main-section-subtitle">رحلتنا في إعادة البناء والأمل</p>
          </div>

          <div className="main-about-content">
            <div className="main-about-text">
              <h3 className="main-about-heading">من نحن</h3>
              <p className="main-about-paragraph">
                بفعل التداعيات الكبرى للعدوان الصهيونـي على لبنان عام 1982، والآثار السلبية للحرب الداخلية، استفحل الحرمان في المناطق اللبنانية المنسيّة تاريخيا ً، لا سيما في البقاع والجنوب والشمال، فباتت تفتقر لأدنـى مقومات الحياة... فكان لا بُدَّ من وقفة محسوبة ومدروسة للحدِّ من الأخطار الناجمة عن تفاقم الفقر والعوز... بموازاة وقفة العزِّ المجيدة والمشرفة لرجال المقاومة الإسلاميّة في وجه العدو الغادر ليتكامل العطاءان (الجهاد والبناء). ومن هذا المخاض، ولدت جمعية مؤسسة جهاد البناء الإنمائيّة، بموجب علم وخبر 239/أ.د 1988 تعديل 304/أ.د 1995
              </p>
            </div>

            <div className="main-about-image">
              <img
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200"
                alt="إحصائيات المناطق"
                className="main-about-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="main-achievements">
        <div className="main-container">
          <div className="main-section-header">
            <Award className="main-section-icon" />
            <h2 className="main-section-title">إنجازاتنا الرئيسية</h2>
            <p className="main-section-subtitle">ما حققناه معاً خلال المشروع</p>
          </div>

          <div className="main-achievements-grid">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div key={index} className="main-achievement-card">
                  <div className="main-achievement-image-container">
                    <img
                      src={achievement.image}
                      alt={achievement.title}
                      className="main-achievement-image"
                    />
                    <div className="main-achievement-overlay"></div>
                  </div>
                  <div className="main-achievement-content">
                    <div className="main-achievement-icon">
                      <Icon size={28} />
                    </div>
                    <h3 className="main-achievement-title">{achievement.title}</h3>
                    <p className="main-achievement-description">{achievement.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="main-testimonials">
        <div className="main-container">
          <div className="main-section-header">
            <Users className="main-section-icon" />
            <h2 className="main-section-title">شهادات المستفيدين</h2>
            <p className="main-section-subtitle">كلمات من القلب من عائلاتنا</p>
          </div>

          <div className="main-testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="main-testimonial-card">
                <div className="main-testimonial-quote">"</div>
                <p className="main-testimonial-text">{testimonial.text}</p>
                <div className="main-testimonial-author">
                  <p className="main-testimonial-name">{testimonial.name}</p>
                  <p className="main-testimonial-city">{testimonial.city}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="main-cta">
        <div className="main-container">
          <div className="main-cta-content">
            <h2 className="main-cta-title">هل تحتاج إلى مساعدة؟</h2>
            <p className="main-cta-description">
              نحن هنا لمساعدتك في إعادة بناء منزلك وحياتك
            </p>
            <button className="main-cta-button" onClick={() => navigate('/user')}>
              سجل الآن
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}