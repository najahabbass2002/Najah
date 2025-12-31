import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Upload, FileText, CheckCircle } from 'lucide-react';
import { useData } from './DataContext';
import '../styles/EngineerInspection.css';

export default function EngineerInspection() {
  const navigate = useNavigate();
  const location = useLocation();
  const { addDamageReport } = useData();
  const userData = location.state?.userData || {};

  const [documentType, setDocumentType] = useState('');
  const [housePlanPreview, setHousePlanPreview] = useState(null);
  const [municipalityDocPreview, setMunicipalityDocPreview] = useState(null);

  const handleImageChange = (e, setPreview) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // إنشاء التقرير
    const report = {
      ...userData,
      documentType: documentType,
      housePlanImage: documentType === 'house-plan' ? housePlanPreview : null,
      municipalityDoc: documentType === 'municipality-doc' ? municipalityDocPreview : null,
      status: 'pending',
      timestamp: new Date().toISOString(),
    };

    // إضافة التقرير
    addDamageReport(report);

    // التوجيه لصفحة النجاح
    navigate('/user/success');
  };

  return (
    <div className="engineer-inspection-container">
      {/* Background */}
      <div className="engineer-inspection-background">
        <img
          src="https://images.unsplash.com/photo-1681566820368-178ff736fa3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjByZWNvbnN0cnVjdGlvbnxlbnwxfHx8fDE3NjM1NjMwODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="خلفية"
          className="engineer-inspection-bg-image"
        />
        <div className="engineer-inspection-overlay"></div>
      </div>

      {/* Decorative Elements */}
      <div className="engineer-inspection-glow-top"></div>
      <div className="engineer-inspection-glow-bottom"></div>

      {/* Main Content */}
      <div className="engineer-inspection-content">
        {/* Header */}
        <div className="engineer-inspection-header">
          <div className="engineer-inspection-logo">
            <div className="engineer-inspection-logo-icon">
              <Home style={{ width: '1.5rem', height: '1.5rem', color: '#fecaca', transform: 'rotate(-45deg)' }} />
            </div>
          </div>
          <h1 className="engineer-inspection-title">
            نبضهم حجرُ الأساس
          </h1>
          <div className="engineer-inspection-divider">
            <div className="engineer-inspection-divider-line"></div>
            <div className="engineer-inspection-divider-diamond"></div>
            <div className="engineer-inspection-divider-line"></div>
          </div>
          <p className="engineer-inspection-subtitle">من دمهم نُعيد الحياة</p>
        </div>

        {/* Form Card */}
        <div className="engineer-inspection-card">
          <div className="engineer-inspection-card-header">
            <div className="engineer-inspection-card-title-wrapper">
              <FileText style={{ width: '1.25rem', height: '1.25rem' }} />
              <h2 className="engineer-inspection-card-title">طلب كشف مهندس</h2>
            </div>
            <p className="engineer-inspection-card-description">
              يرجى إرفاق خريطة المنزل أو إفادة من البلدية عن المنزل
            </p>
          </div>

          <div className="engineer-inspection-card-content">
            <form onSubmit={handleSubmit} className="engineer-inspection-form">
              {/* اختيار نوع الوثيقة */}
              <div className="engineer-inspection-form-group">
                <label className="engineer-inspection-label">
                  <FileText className="engineer-inspection-label-icon" />
                  نوع الوثيقة المتوفرة
                </label>
                <div className="engineer-inspection-radio-group">
                  <label className="engineer-inspection-radio-label">
                    <input
                      type="radio"
                      name="document-type"
                      value="house-plan"
                      className="engineer-inspection-radio"
                      required
                      onChange={(e) => setDocumentType(e.target.value)}
                    />
                    <span>خريطة المنزل</span>
                  </label>
                  <label className="engineer-inspection-radio-label">
                    <input
                      type="radio"
                      name="document-type"
                      value="municipality-doc"
                      className="engineer-inspection-radio"
                      required
                      onChange={(e) => setDocumentType(e.target.value)}
                    />
                    <span>إفادة من البلدية</span>
                  </label>
                </div>
              </div>

              {/* رفع خريطة المنزل */}
              {documentType === 'house-plan' && (
                <div className="engineer-inspection-form-group">
                  <label htmlFor="house-plan" className="engineer-inspection-label">
                    <Upload className="engineer-inspection-label-icon" />
                    صورة خريطة المنزل
                  </label>
                  <div className="engineer-inspection-file-input-wrapper">
                    <input
                      id="house-plan"
                      type="file"
                      accept="image/*"
                      className="engineer-inspection-file-input"
                      required
                      onChange={(e) => handleImageChange(e, setHousePlanPreview)}
                    />
                    <label htmlFor="house-plan" className="engineer-inspection-file-label">
                      <Upload style={{ width: '1rem', height: '1rem' }} />
                      <span>اختر صورة خريطة المنزل</span>
                    </label>
                  </div>
                  {housePlanPreview && (
                    <div className="engineer-inspection-preview">
                      <img
                        src={housePlanPreview}
                        alt="Preview"
                        className="engineer-inspection-preview-image"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* رفع إفادة البلدية */}
              {documentType === 'municipality-doc' && (
                <div className="engineer-inspection-form-group">
                  <label htmlFor="municipality-doc" className="engineer-inspection-label">
                    <Upload className="engineer-inspection-label-icon" />
                    صورة إفادة من البلدية
                  </label>
                  <div className="engineer-inspection-file-input-wrapper">
                    <input
                      id="municipality-doc"
                      type="file"
                      accept="image/*"
                      className="engineer-inspection-file-input"
                      required
                      onChange={(e) => handleImageChange(e, setMunicipalityDocPreview)}
                    />
                    <label htmlFor="municipality-doc" className="engineer-inspection-file-label">
                      <Upload style={{ width: '1rem', height: '1rem' }} />
                      <span>اختر صورة إفادة البلدية</span>
                    </label>
                  </div>
                  {municipalityDocPreview && (
                    <div className="engineer-inspection-preview">
                      <img
                        src={municipalityDocPreview}
                        alt="Preview"
                        className="engineer-inspection-preview-image"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* زر الإرسال */}
              <div className="engineer-inspection-actions">
                <button type="submit" className="engineer-inspection-submit-btn">
                  <CheckCircle style={{ width: '1.25rem', height: '1.25rem' }} />
                  <span>إرسال الطلب</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/')}
                  className="engineer-inspection-back-btn"
                >
                  العودة للرئيسية
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Decorative Line */}
      <div className="engineer-inspection-bottom-line"></div>
    </div>
  );
}