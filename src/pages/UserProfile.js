/**
 * UserProfile.js
 * صفحة الملف الشخصي للمستخدم المسجل - تعرض جميع بيانات المستخدم وتقرير الأضرار
 * محمية بنظام المصادقة - يجب تسجيل الدخول للوصول إليها#
 * IT SHOULD BRING THE DATA FROM THE DATA BASE 
 */

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, User, Mail, Phone, MapPin, Building, FileText, LogOut, Edit2, Save, X } from 'lucide-react';
import { useUserAuth } from './UserAuthContext';
import '../styles/UserProfile.css';

export default function UserProfile() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useUserAuth();
  const [isEditing, setIsEditing] = useState(false);

  // التحقق من تسجيل الدخول
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/user/login');
    }
  }, [isAuthenticated, navigate]);

  // بيانات المستخدم من Context
  const [userData, setUserData] = useState(user || {
    username: '',
    email: '',
    phone: '',
    city: '',
    address: '',
    houseStatus: '',
    firstName: '',
    lastName: '',
    fatherName: '',
    repairStatus: ''
  });

  // تحديث بيانات المستخدم عند تغيير user
  useEffect(() => {
    if (user) {
      setUserData(user);
      setEditedData(user);
    }
  }, [user]);

  const [editedData, setEditedData] = useState({...userData});

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    setUserData({...editedData});
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedData({...userData});
    setIsEditing(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditedData(prevData => ({
      ...prevData,
      [name]: value
    }));
  };

  // تحديد status class للتقرير
  const getStatusClass = () => {
    if (!userData.damageReport) return '';
    const status = userData.damageReport.status;
    if (status === 'مقبول') return 'status-approved';
    if (status === 'مرفوض') return 'status-rejected';
    return 'status-pending';
  };

  const getStatusBadgeClass = () => {
    if (!userData.damageReport) return '';
    const status = userData.damageReport.status;
    if (status === 'مقبول') return 'approved';
    if (status === 'مرفوض') return 'rejected';
    return 'pending';
  };

  return (
    <div className="user-profile-container">
      {/* Background with Overlay */}
      <div className="user-profile-background">
        <img
          src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYW1hZ2VkJTIwaG91c2V8ZW58MHx8fHwxNzMyMTIzNDU2fDA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="خلفية"
          className="user-profile-bg-image"
        />
        <div className="user-profile-overlay"></div>
      </div>

      {/* Decorative Elements */}
      <div className="user-profile-glow-top"></div>
      <div className="user-profile-glow-bottom"></div>

      {/* Main Content */}
      <div className="user-profile-content">
        {/* Header */}
        <div className="user-profile-header">
          <div className="user-profile-logo">
            <div className="user-profile-logo-icon">
              <Home style={{ width: '1.5rem', height: '1.5rem', color: '#fecaca', transform: 'rotate(-45deg)' }} />
            </div>
          </div>
          <h1 className="user-profile-title">نبضهم حجرُ الأساس</h1>
          <div className="user-profile-divider">
            <div className="user-profile-divider-line"></div>
            <div className="user-profile-divider-diamond"></div>
            <div className="user-profile-divider-line"></div>
          </div>
        </div>

        <div className="user-profile-main">
          {/* User Info Card */}
          <div className="user-profile-info-card">
            <div className="user-profile-info-header">
              <div className="user-profile-info-title-wrapper">
                <User style={{ width: '1.25rem', height: '1.25rem' }} />
                <h2 className="user-profile-info-title">معلومات الحساب</h2>
              </div>
              <button onClick={handleLogout} className="user-profile-logout-btn">
                <LogOut style={{ width: '1rem', height: '1rem' }} />
                <span>تسجيل خروج</span>
              </button>
            </div>

            <div className="user-profile-info-content">
              {/* الاسم الكامل */}
              {(userData.firstName || userData.fatherName || userData.lastName) && (
                <div className="user-profile-info-item">
                  <User className="user-profile-info-icon" />
                  <div>
                    <p className="user-profile-info-label">الاسم الكامل</p>
                    <p className="user-profile-info-value">
                      {userData.firstName} {userData.fatherName} {userData.lastName}
                    </p>
                  </div>
                </div>
              )}

              <div className="user-profile-info-item">
                <User className="user-profile-info-icon" />
                <div>
                  <p className="user-profile-info-label">الاسم</p>
                  <input
                    type="text"
                    name="username"
                    value={editedData.username}
                    onChange={handleInputChange}
                    className="user-profile-info-value"
                    readOnly={!isEditing}
                  />
                </div>
              </div>

              <div className="user-profile-info-item">
                <Mail className="user-profile-info-icon" />
                <div>
                  <p className="user-profile-info-label">البريد الإلكتروني</p>
                  <input
                    type="email"
                    name="email"
                    value={editedData.email}
                    onChange={handleInputChange}
                    className="user-profile-info-value"
                    readOnly={!isEditing}
                  />
                </div>
              </div>

              <div className="user-profile-info-item">
                <Phone className="user-profile-info-icon" />
                <div>
                  <p className="user-profile-info-label">رقم الهاتف</p>
                  <input
                    type="tel"
                    name="phone"
                    value={editedData.phone}
                    onChange={handleInputChange}
                    className="user-profile-info-value"
                    readOnly={!isEditing}
                  />
                </div>
              </div>

              <div className="user-profile-info-item">
                <Building className="user-profile-info-icon" />
                <div>
                  <p className="user-profile-info-label">المدينة</p>
                  <input
                    type="text"
                    name="city"
                    value={editedData.city}
                    onChange={handleInputChange}
                    className="user-profile-info-value"
                    readOnly={!isEditing}
                  />
                </div>
              </div>

              <div className="user-profile-info-item">
                <MapPin className="user-profile-info-icon" />
                <div>
                  <p className="user-profile-info-label">العنوان</p>
                  <input
                    type="text"
                    name="address"
                    value={editedData.address}
                    onChange={handleInputChange}
                    className="user-profile-info-value"
                    readOnly={!isEditing}
                  />
                </div>
              </div>

              <div className="user-profile-info-item">
                <FileText className="user-profile-info-icon" />
                <div>
                  <p className="user-profile-info-label">حالة المنزل</p>
                  {isEditing ? (
                    <div className="user-profile-house-status-options">
                      <label className="user-profile-house-status-label">
                        <input
                          type="radio"
                          name="houseStatus"
                          value="متضرر"
                          checked={editedData.houseStatus === 'متضرر'}
                          onChange={(e) => setEditedData({...editedData, houseStatus: e.target.value})}
                          className="user-profile-house-status-radio"
                        />
                        <span>متضرر</span>
                      </label>
                      <label className="user-profile-house-status-label">
                        <input
                          type="radio"
                          name="houseStatus"
                          value="مهدم"
                          checked={editedData.houseStatus === 'مهدم'}
                          onChange={(e) => setEditedData({...editedData, houseStatus: e.target.value})}
                          className="user-profile-house-status-radio"
                        />
                        <span>مهدم</span>
                      </label>
                      <label className="user-profile-house-status-label">
                        <input
                          type="radio"
                          name="houseStatus"
                          value="مطلوب كشف من مهندس"
                          checked={editedData.houseStatus === 'مطلوب كشف من مهندس'}
                          onChange={(e) => setEditedData({...editedData, houseStatus: e.target.value})}
                          className="user-profile-house-status-radio"
                        />
                        <span>مطلوب كشف من مهندس</span>
                      </label>
                    </div>
                  ) : (
                    <p className="user-profile-info-value user-profile-status-badge">{userData.houseStatus}</p>
                  )}
                </div>
              </div>

              {/* حالة الإصلاح */}
              {userData.repairStatus && (
                <div className="user-profile-info-item">
                  <FileText className="user-profile-info-icon" />
                  <div>
                    <p className="user-profile-info-label">حالة الإصلاح</p>
                    <p className="user-profile-info-value user-profile-status-badge">
                      {userData.repairStatus}
                    </p>
                  </div>
                </div>
              )}

              {/* تاريخ التسجيل */}
              {userData.registrationDate && (
                <div className="user-profile-info-item">
                  <FileText className="user-profile-info-icon" />
                  <div>
                    <p className="user-profile-info-label">تاريخ التسجيل</p>
                    <p className="user-profile-info-value">
                      {new Date(userData.registrationDate).toLocaleDateString('ar-LB', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                </div>
              )}

              {isEditing && (
                <div className="user-profile-info-item">
                  <div className="user-profile-info-icon"></div>
                  <div>
                    <button onClick={handleSave} className="user-profile-save-btn">
                      <Save style={{ width: '1rem', height: '1rem' }} />
                      <span>حفظ التغييرات</span>
                    </button>
                    <button onClick={handleCancel} className="user-profile-cancel-btn">
                      <X style={{ width: '1rem', height: '1rem' }} />
                      <span>إلغاء</span>
                    </button>
                  </div>
                </div>
              )}

              {!isEditing && (
                <div className="user-profile-info-item">
                  <div className="user-profile-info-icon"></div>
                  <div>
                    <button onClick={handleEdit} className="user-profile-edit-btn">
                      <Edit2 style={{ width: '1rem', height: '1rem' }} />
                      <span>تحرير المعلومات</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Damage Report Display Only */}
          {userData.damageReport && (
            <div className="user-profile-damage-card">
              <div className="user-profile-damage-header">
                <div className="user-profile-damage-title-wrapper">
                  <FileText style={{ width: '1.25rem', height: '1.25rem' }} />
                  <h2 className="user-profile-damage-title">تقرير الأضرار</h2>
                </div>
              </div>

              {/* عرض التقرير المُعبأ مسبقاً */}
              <div className={`user-profile-damage-report-display ${getStatusClass()}`}>
                {/* حالة التقرير */}
                <div className="damage-report-status-header">
                  <div className="damage-report-status-title">
                    <FileText style={{ width: '1.5rem', height: '1.5rem' }} />
                    <h3 style={{ margin: 0, fontSize: '1.25rem' }}>التقرير المقدم</h3>
                  </div>
                  <div className={`damage-report-status-badge ${getStatusBadgeClass()}`}>
                    {userData.damageReport.status === 'مقبول' && '✅ مقبول'}
                    {userData.damageReport.status === 'مرفوض' && '❌ مرفوض'}
                    {userData.damageReport.status === 'قيد المراجعة' && '⏳ قيد المراجعة'}
                  </div>
                </div>

                {/* تواريخ */}
                <div className="damage-report-dates">
                  <div className="damage-report-date-item">
                    <p className="damage-report-date-label">تاريخ التقديم</p>
                    <p className="damage-report-date-value">{userData.damageReport.submissionDate}</p>
                  </div>
                  {userData.damageReport.approvalDate && (
                    <div className="damage-report-date-item approved">
                      <p className="damage-report-date-label">تاريخ القبول</p>
                      <p className="damage-report-date-value">{userData.damageReport.approvalDate}</p>
                    </div>
                  )}
                  {userData.damageReport.rejectionDate && (
                    <div className="damage-report-date-item rejected">
                      <p className="damage-report-date-label">تاريخ الرفض</p>
                      <p className="damage-report-date-value">{userData.damageReport.rejectionDate}</p>
                    </div>
                  )}
                </div>

                {/* الوصف */}
                <div className="damage-report-section">
                  <h4 className="damage-report-section-title">📝 وصف الأضرار:</h4>
                  <div className="damage-report-section-content">
                    {userData.damageReport.description}
                  </div>
                </div>

                {/* التكلفة */}
                <div className="damage-report-costs">
                  <div className="damage-report-cost-item estimated">
                    <p className="damage-report-cost-label">💰 التكلفة المقدرة</p>
                    <p className="damage-report-cost-value">
                      ${Number(userData.damageReport.estimatedCost).toLocaleString()}
                    </p>
                  </div>
                  {userData.damageReport.actualCost && (
                    <div className="damage-report-cost-item actual">
                      <p className="damage-report-cost-label">💵 التكلفة الفعلية</p>
                      <p className="damage-report-cost-value">
                        ${Number(userData.damageReport.actualCost).toLocaleString()}
                      </p>
                    </div>
                  )}
                </div>

                {/* صور الأضرار */}
                <div className="damage-report-section">
                  <h4 className="damage-report-section-title">
                    📷 صور الأضرار ({userData.damageReport.images.length})
                  </h4>
                  <div className="damage-report-images">
                    {userData.damageReport.images.map((img, index) => (
                      <div key={index} className="damage-report-image-item">
                        <img src={img} alt={`صورة ${index + 1}`} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* زيارة المهندس (للمنازل المهدمة) */}
                {userData.damageReport.engineerVisit && userData.damageReport.engineerVisit.scheduled && (
                  <div className="damage-report-engineer-visit">
                    <h4 className="damage-report-engineer-title">
                      👷 زيارة المهندس المجدولة
                    </h4>
                    <div className="damage-report-engineer-details">
                      <p><strong>📅 التاريخ:</strong> {userData.damageReport.engineerVisit.date}</p>
                      <p><strong>⏰ الوقت:</strong> {userData.damageReport.engineerVisit.time}</p>
                      <p><strong>👨‍🔧 اسم المهندس:</strong> {userData.damageReport.engineerVisit.engineerName}</p>
                      <p><strong>📝 ملاحظات:</strong> {userData.damageReport.engineerVisit.notes}</p>
                    </div>
                  </div>
                )}

                {/* صور الإصلاح */}
                {userData.damageReport.repairImages && userData.damageReport.repairImages.length > 0 && (
                  <div className="damage-report-repair-section">
                    <h4 className="damage-report-repair-title">
                      ✅ صور بعد الإصلاح ({userData.damageReport.repairImages.length})
                    </h4>
                    <div className="damage-report-repair-images">
                      {userData.damageReport.repairImages.map((img, index) => (
                        <div key={index} className="damage-report-repair-image-item">
                          <img src={img} alt={`صورة إصلاح ${index + 1}`} />
                        </div>
                      ))}
                    </div>
                    {userData.damageReport.repairNotes && (
                      <div className="damage-report-repair-notes">
                        <p>
                          <strong>📝 ملاحظات الإصلاح:</strong> {userData.damageReport.repairNotes}
                        </p>
                      </div>
                    )}
                    {userData.damageReport.repairCompletionDate && (
                      <p className="damage-report-completion-date">
                        📅 تاريخ إتمام الإصلاح: {userData.damageReport.repairCompletionDate}
                      </p>
                    )}
                  </div>
                )}

                {/* سبب الرفض */}
                {userData.damageReport.status === 'مرفوض' && userData.damageReport.rejectionReason && (
                  <div className="damage-report-rejection">
                    <h4 className="damage-report-rejection-title">
                      ❌ سبب الرفض:
                    </h4>
                    <p className="damage-report-rejection-text">
                      {userData.damageReport.rejectionReason}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Back to Home Link */}
        <div className="user-profile-back-link">
          <button 
            onClick={() => navigate('/')}
            className="user-profile-back-btn"
          >
            <span>العودة للصفحة الرئيسية</span>
          </button>
        </div>
      </div>

      {/* Bottom Decorative Line */}
      <div className="user-profile-bottom-line"></div>
    </div>
  );
}
