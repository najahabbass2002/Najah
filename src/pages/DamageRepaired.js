import { useState} from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Upload, Send, LogOut, X, Camera, FileText } from 'lucide-react';
import { useData } from './DataContext';
import '../styles/DamagePages.css';

export default function DamageRepaired() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addDamageReport } = useData();
  const userData = location.state?.userData || {};
  
  const [beforeImages, setBeforeImages] = useState([]);
  const [invoiceImages, setInvoiceImages] = useState([]);
  const [afterImages, setAfterImages] = useState([]);
  const [damageDescription, setDamageDescription] = useState('');

  const handleImageUpload = (e, setter, currentImages) => {
    const files = Array.from(e.target.files);
    const newImages = files.map(file => ({
      file,
      preview: URL.createObjectURL(file),
      id: Math.random().toString(36)
    }));
    setter([...currentImages, ...newImages]);
  };

  const removeImage = (id, setter, currentImages) => {
    setter(currentImages.filter(img => img.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // دمج البيانات
    const fullData = {
      ...userData,
      damageDescription,
      beforeImages: beforeImages.map(img => img.preview),
      invoiceImages: invoiceImages.map(img => img.preview),
      afterImages: afterImages.map(img => img.preview),
    };

    // إرسال البيانات للمدير
    addDamageReport(fullData);

    // التوجيه لصفحة النجاح
    navigate('/success', { state: { userData: fullData } });
  };

  const handleLogout = () => {
    navigate('/');
  };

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
              يرجى إضافة صور وتفاصيل الأضرار قبل وبعد الإصلاح
            </p>
          </div>

          {/* Damage Report Form */}
          <form onSubmit={handleSubmit} className="damage-page-form-card">
            {/* Section 1: صور قبل التصليح */}
            <div className="damage-page-section">
              <div className="damage-page-section-title">
                <Camera style={{ width: '1.25rem', height: '1.25rem' }} />
                <h2>أ- صور قبل التصليح</h2>
              </div>

              <div className="damage-page-form-group">
                <label className="damage-page-label">
                  شرح الأضرار في الصور
                </label>
                <textarea
                  className="damage-page-textarea"
                  rows={6}
                  value={damageDescription}
                  onChange={(e) => setDamageDescription(e.target.value)}
                  placeholder="مثال: يوجد 4 شبابيك متضررة، طول الشباك 1.5 متر وعرضه 1 متر، تحتاج إلى استبدال كامل. كما يوجد تشققات في الجدار الشمالي بطول 3 أمتار..."
                  required
                ></textarea>
              </div>

              <div className="damage-page-form-group">
                <label className="damage-page-label">
                  <Upload style={{ width: '1rem', height: '1rem' }} />
                  صور الأضرار قبل التصليح
                </label>
                <div className="damage-page-upload-wrapper">
                  <input
                    type="file"
                    id="before-images"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleImageUpload(e, setBeforeImages, beforeImages)}
                    className="damage-page-file-input"
                    required
                  />
                  <label htmlFor="before-images" className="damage-page-upload-label">
                    <Upload style={{ width: '1.5rem', height: '1.5rem' }} />
                    <span>اضغط لاختيار الصور أو اسحبها هنا</span>
                    <span className="damage-page-upload-hint">يمكنك اختيار عدة صور</span>
                  </label>
                </div>
              </div>

              {beforeImages.length > 0 && (
                <div className="damage-page-images-grid">
                  {beforeImages.map((img) => (
                    <div key={img.id} className="damage-page-image-item">
                      <img src={img.preview} alt="صورة قبل التصليح" />
                      <button
                        type="button"
                        onClick={() => removeImage(img.id, setBeforeImages, beforeImages)}
                        className="damage-page-remove-btn"
                        aria-label="حذف الصورة"
                      >
                        <X style={{ width: '1rem', height: '1rem' }} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Section 2: صور الفواتير */}
            <div className="damage-page-section">
              <div className="damage-page-section-title">
                <FileText style={{ width: '1.25rem', height: '1.25rem' }} />
                <h2>ب- صور الفواتير (إجباري)</h2>
              </div>

              <div className="damage-page-form-group">
                <label className="damage-page-label">
                  <Upload style={{ width: '1rem', height: '1rem' }} />
                  صور الفواتير التي تم دفعها للتصليح
                </label>
                <div className="damage-page-upload-wrapper">
                  <input
                    type="file"
                    id="invoice-images"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleImageUpload(e, setInvoiceImages, invoiceImages)}
                    className="damage-page-file-input"
                    required
                  />
                  <label htmlFor="invoice-images" className="damage-page-upload-label">
                    <Upload style={{ width: '1.5rem', height: '1.5rem' }} />
                    <span>اضغط لاختيار صور الفواتير</span>
                    <span className="damage-page-upload-hint">يجب إرفاق صور الفواتير</span>
                  </label>
                </div>
              </div>

              {invoiceImages.length > 0 && (
                <div className="damage-page-images-grid">
                  {invoiceImages.map((img) => (
                    <div key={img.id} className="damage-page-image-item">
                      <img src={img.preview} alt="صورة فاتورة" />
                      <button
                        type="button"
                        onClick={() => removeImage(img.id, setInvoiceImages, invoiceImages)}
                        className="damage-page-remove-btn"
                        aria-label="حذف الصورة"
                      >
                        <X style={{ width: '1rem', height: '1rem' }} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Section 3: صور بعد التصليح */}
            <div className="damage-page-section">
              <div className="damage-page-section-title">
                <Camera style={{ width: '1.25rem', height: '1.25rem' }} />
                <h2>ج- صور بعد التصليح</h2>
              </div>

              <div className="damage-page-form-group">
                <label className="damage-page-label">
                  <Upload style={{ width: '1rem', height: '1rem' }} />
                  صور المنزل بعد الإصلاح
                </label>
                <div className="damage-page-upload-wrapper">
                  <input
                    type="file"
                    id="after-images"
                    accept="image/*"
                    multiple
                    onChange={(e) => handleImageUpload(e, setAfterImages, afterImages)}
                    className="damage-page-file-input"
                  />
                  <label htmlFor="after-images" className="damage-page-upload-label">
                    <Upload style={{ width: '1.5rem', height: '1.5rem' }} />
                    <span>اضغط لاختيار الصور</span>
                    <span className="damage-page-upload-hint">اختياري</span>
                  </label>
                </div>
              </div>

              {afterImages.length > 0 && (
                <div className="damage-page-images-grid">
                  {afterImages.map((img) => (
                    <div key={img.id} className="damage-page-image-item">
                      <img src={img.preview} alt="صورة بعد التصليح" />
                      <button
                        type="button"
                        onClick={() => removeImage(img.id, setAfterImages, afterImages)}
                        className="damage-page-remove-btn"
                        aria-label="حذف الصورة"
                      >
                        <X style={{ width: '1rem', height: '1rem' }} />
                      </button>
                    </div>
                  ))}
                </div>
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