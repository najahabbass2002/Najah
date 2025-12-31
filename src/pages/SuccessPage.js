/**
 * SuccessPage.js
 * صفحة النجاح - تظهر بعد إرسال التقرير بنجاح
 * تحتوي على رسالة تأكيد وتعليمات للخطوات التالية
 */

import { useNavigate, useLocation } from 'react-router-dom';
import { CheckCircle, Home } from 'lucide-react';
import '../styles/SuccessPage.css';

export default function SuccessPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const userData = location.state?.userData || {};

  return (
    <div className="success-container">
      {/* Background */}
      <div className="success-background">
        <div className="success-overlay"></div>
      </div>

      {/* Decorative Elements */}
      <div className="success-glow-top"></div>
      <div className="success-glow-bottom"></div>

      {/* Main Content */}
      <div className="success-content">
        {/* Success Icon */}
        <div className="success-icon-wrapper">
          <CheckCircle className="success-icon" />
        </div>

        {/* Success Message */}
        <h1 className="success-title">تم إرسال التقرير بنجاح</h1>
        <p className="success-subtitle">
          نرجو منك الانتظار، سيصلك الجواب قريباً
        </p>

        {/* Divider */}
        <div className="success-divider">
          <div className="success-divider-line"></div>
          <div className="success-divider-diamond"></div>
          <div className="success-divider-line"></div>
        </div>

        {/* User Data Summary */}
        {userData && Object.keys(userData).length > 0 && (
          <div className="success-data-card">
            <h2 className="success-data-title">البيانات المرسلة</h2>
            <div className="success-data-content">
              {userData.email && (
                <div className="success-data-item">
                  <span className="success-data-label">البريد الإلكتروني:</span>
                  <span className="success-data-value">{userData.email}</span>
                </div>
              )}
              {userData.firstName && (
                <div className="success-data-item">
                  <span className="success-data-label">الاسم الكامل:</span>
                  <span className="success-data-value">
                    {userData.firstName} {userData.fatherName} {userData.lastName}
                  </span>
                </div>
              )}
              {userData.phone && (
                <div className="success-data-item">
                  <span className="success-data-label">رقم الهاتف:</span>
                  <span className="success-data-value">{userData.phone}</span>
                </div>
              )}
              {userData.city && (
                <div className="success-data-item">
                  <span className="success-data-label">المدينة:</span>
                  <span className="success-data-value">{userData.city}</span>
                </div>
              )}
              {userData.address && (
                <div className="success-data-item">
                  <span className="success-data-label">العنوان:</span>
                  <span className="success-data-value">{userData.address}</span>
                </div>
              )}
              {userData.houseStatus && (
                <div className="success-data-item">
                  <span className="success-data-label">حالة المنزل:</span>
                  <span className="success-data-value success-status-badge">
                    {userData.houseStatus}
                  </span>
                </div>
              )}
              {userData.repairStatus && (
                <div className="success-data-item">
                  <span className="success-data-label">حالة الإصلاح:</span>
                  <span className="success-data-value">{userData.repairStatus}</span>
                </div>
              )}
            </div>

            {/* Damage Description */}
            {userData.damageDescription && (
              <div className="success-data-section">
                <h3 className="success-section-title">شرح الأضرار</h3>
                <div className="success-description-box">
                  {userData.damageDescription}
                </div>
              </div>
            )}

            {/* Before Images */}
            {userData.beforeImages && userData.beforeImages.length > 0 && (
              <div className="success-data-section">
                <h3 className="success-section-title">صور قبل التصليح ({userData.beforeImages.length})</h3>
                <div className="success-images-grid">
                  {userData.beforeImages.map((img, index) => (
                    <div key={index} className="success-image-wrapper">
                      <img src={img} alt={`قبل التصليح ${index + 1}`} className="success-image" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Invoice Images */}
            {userData.invoiceImages && userData.invoiceImages.length > 0 && (
              <div className="success-data-section">
                <h3 className="success-section-title">صور الفواتير ({userData.invoiceImages.length})</h3>
                <div className="success-images-grid">
                  {userData.invoiceImages.map((img, index) => (
                    <div key={index} className="success-image-wrapper">
                      <img src={img} alt={`فاتورة ${index + 1}`} className="success-image" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* After Images */}
            {userData.afterImages && userData.afterImages.length > 0 && (
              <div className="success-data-section">
                <h3 className="success-section-title">صور بعد التصليح ({userData.afterImages.length})</h3>
                <div className="success-images-grid">
                  {userData.afterImages.map((img, index) => (
                    <div key={index} className="success-image-wrapper">
                      <img src={img} alt={`بعد التصليح ${index + 1}`} className="success-image" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Damage Images (for not repaired) */}
            {userData.damageImages && userData.damageImages.length > 0 && (
              <div className="success-data-section">
                <h3 className="success-section-title">صور الأضرار ({userData.damageImages.length})</h3>
                <div className="success-images-grid">
                  {userData.damageImages.map((img, index) => (
                    <div key={index} className="success-image-wrapper">
                      <img src={img} alt={`ضرر ${index + 1}`} className="success-image" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div className="success-actions">
          <button onClick={() => navigate('/')} className="success-btn success-btn-primary">
            <Home style={{ width: '1.25rem', height: '1.25rem' }} />
            <span>العودة للصفحة الرئيسية</span>
          </button>
        </div>
      </div>
    </div>
  );
}