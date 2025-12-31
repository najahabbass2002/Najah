import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Upload, Send, LogOut, X, Camera } from 'lucide-react';
import { useData } from './DataContext';
import '../styles/DamagePages.css';

export default function DamageNotRepaired() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addDamageReport } = useData();
  const userData = location.state?.userData || {};
  const isDestroyed = location.state?.isDestroyed || false;
  const needsInspection = location.state?.needsInspection || false;
  
  const [damageImages, setDamageImages] = useState([]);
  const [damageDescription, setDamageDescription] = useState('');

  // إذا كان المنزل مهدم، إرسال التقرير مباشرة
  useEffect(() => {
    if (isDestroyed) {
      // إرسال التقرير مباشرة
      const fullData = {
        ...userData,
        damageDescription: damageDescription || 'المنزل مهدم بالكامل',
        damageImages: [],
      };
      
      addDamageReport(fullData);
      
      // التوجيه مباشرة لصفحة النجاح
      navigate('/success', { state: { userData: fullData } });
    }
  }, [isDestroyed]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36)
    }));
    setDamageImages([...damageImages, ...newImages]);
  };

  const removeImage = (id) => {
    setDamageImages(damageImages.filter(img => img.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // دمج البيانات
    const fullData = {
      ...userData,
      damageDescription,
      damageImages: damageImages.map(img => img.preview),
    };

    // إرسال البيانات للمدير
    addDamageReport(fullData);

    // التوجيه لصفحة النجاح
    navigate('/success', { state: { userData: fullData } });
  };

  const handleLogout = () => {
    navigate('/');
  };

  // إذا كان المنزل مهدم، لا تعرض الصفحة (سيتم التوجيه في useEffect)
  if (isDestroyed) {
    return (
      <div className="damage-page-container">
        <div className="damage-page-content-wrapper" style={{ 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center', 
          minHeight: '100vh',
          color: 'white',
          fontSize: '1.5rem'
        }}>
          جاري معالجة التقرير...
        </div>
      </div>
    );
  }

  return (
    <div className="damage-page-container">
      {/* Background */}
      <div className="damage-page-background">
        <img
          src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlfGVufDF8fHx8MTc2MzU2MzA4N3ww&ixlib=rb-4.1.0&q=80&w=1080"
          alt="خلفية"
          className="damage-page-bg-image"
        />
        <div className="damage-page-overlay"></div>
      </div>

      {/* Decorative Elements */}
      <div className="damage-page-glow-top"></div>
      <div className="damage-page-glow-bottom"></div>

      {/* Header */}
      <header className="damage-page-header">
        <div className="damage-page-header-content">
          <div className="damage-page-logo" onClick={() => navigate('/')}>
            <Home style={{ width: '1.25rem', height: '1.25rem', color: '#fca5a5' }} />
            <span className="damage-page-logo-text">نبضهم حجرُ الأساس</span>
          </div>
          <button className="damage-page-logout-btn" onClick={handleLogout}>
            <LogOut style={{ width: '1rem', height: '1rem' }} />
            <span>تسجيل الخروج</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="damage-page-main">
        <div className="damage-page-content-wrapper">
          {/* Welcome Message */}
          <div className="damage-page-welcome-card">
            <h1 className="damage-page-welcome-title">
              مرحباً <span className="damage-page-username">{userData.firstName} {userData.fatherName}</span>
            </h1>
            <p className="damage-page-welcome-subtitle">
              يرجى إضافة صور وتفاصيل الأضرار في منزلك
            </p>
          </div>

          {/* Damage Report Form */}
          <form onSubmit={handleSubmit} className="damage-page-form-card">
            <div className="damage-page-section">
              <div className="damage-page-section-title">
                <Camera style={{ width: '1.25rem', height: '1.25rem' }} />
                <h2>تفاصيل الأضرار</h2>
              </div>

              {/* Damage Description */}
              <div className="damage-page-form-group">
                <label className="damage-page-label">
                  أ- تفاصيل عن الأضرار
                </label>
                <textarea
                  className="damage-page-textarea"
                  rows={8}
                  value={damageDescription}
                  onChange={(e) => setDamageDescription(e.target.value)}
                  placeholder="نرجو منك شرح الأضرار بالتفصيل:
                  
- ما هي الأضار الموجودة؟ (شبابيك، أبواب، حيطان، سقف، إلخ)
- كم عددها؟
- ما هي حالة كل ضرر؟
- هل هناك أضرار في البنية التحتية؟

مثال: يوجد 4 شبابيك متضررة بالكامل، طول الشباك 1.5 متر وعرضه 1 متر. كما يوجد تشققات في الجدار الشمالي بطول 3 أمتار وعرض 10 سم. السقف في غرفة النوم متضرر ويوجد تسريب للمياه..."
                  required
                ></textarea>
              </div>

              {/* Image Upload */}
              <div className="damage-page-form-group">
                <label className="damage-page-label">
                  <Upload style={{ width: '1rem', height: '1rem' }} />
                  ب- صور الأضرار في المنزل
                </label>
                <div className="damage-page-upload-wrapper">
                  <input
                    type="file"
                    id="damage-images"
                    accept="image/*"
                    multiple
                    onChange={handleImageUpload}
                    className="damage-page-file-input"
                    required
                  />
                  <label htmlFor="damage-images" className="damage-page-upload-label">
                    <Upload style={{ width: '1.5rem', height: '1.5rem' }} />
                    <span>اضغط لاختيار الصور أو اسحبها هنا</span>
                    <span className="damage-page-upload-hint">يمكنك اختيار عدة صور - حاول تصوير كل ضرر من زوايا مختلفة</span>
                  </label>
                </div>
              </div>

              {/* Image Preview Grid */}
              {damageImages.length > 0 && (
                <div className="damage-page-images-grid">
                  {damageImages.map((img) => (
                    <div key={img.id} className="damage-page-image-item">
                      <img src={img.preview} alt="صورة ضرر" />
                      <button
                        type="button"
                        onClick={() => removeImage(img.id)}
                        className="damage-page-remove-btn"
                        aria-label="حذف الصورة"
                      >
                        <X style={{ width: '1rem', height: '1rem' }} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {damageImages.length > 0 && (
                <p className="damage-page-image-count">
                  تم اختيار {damageImages.length} {damageImages.length === 1 ? 'صورة' : 'صور'}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button type="submit" className="damage-page-submit-btn">
              <Send style={{ width: '1rem', height: '1rem' }} />
              <span>إرسال التقرير للمدير</span>
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}