/**
 * UserAuth.js
 * صفحة تسجيل الدخول والتسجيل للمستخدمين (المتضررين)
 * تحتوي على نموذجين: تسجيل دخول للمستخدمين الموجودين وإنشاء حساب جديد مع جميع البيانات المطلوبة
 */

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Users, Mail, Lock, Phone, MapPin, User, FileText, Upload, Building, AlertCircle } from 'lucide-react';
import { useData } from './DataContext';
import { useUserAuth } from './UserAuthContext';
import '../styles/UserAuth.css';

export default function UserAuth() {
  const navigate = useNavigate();
  const { addUserData } = useData();
  const { login } = useUserAuth();
  const [activeTab, setActiveTab] = useState('login');
  const [houseStatus, setHouseStatus] = useState('');
  const [repairStatus, setRepairStatus] = useState('');
  const [idPhotoPreview, setIdPhotoPreview] = useState(null);
  const [ownershipDocPreview, setOwnershipDocPreview] = useState(null);
  const [housePlanPreview, setHousePlanPreview] = useState(null);
  const [loginError, setLoginError] = useState('');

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

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError(''); // مسح أي أخطاء سابقة
    
    const formData = new FormData(e.target);
    const emailOrUsername = formData.get('login-email');
    const password = formData.get('login-password');

    if (login(emailOrUsername, password)) {
      // تسجيل دخول ناجح
      navigate('/user/profile');
    } else {
      // تسجيل دخول فاشل
      setLoginError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    
    // جمع البيانات من النموذج
    const formData = new FormData(e.target);
    const userData = {
      email: formData.get('register-email'),
      username: formData.get('username'),
      firstName: formData.get('first-name'),
      fatherName: formData.get('father-name'),
      lastName: formData.get('last-name'),
      phone: formData.get('phone'),
      city: formData.get('city'),
      address: formData.get('address'),
      houseStatus: houseStatus,
      repairStatus: repairStatus,
    };

    // حفظ البيانات في Context
    addUserData(userData);

    // التوجيه حسب حالة المنزل
    // إذا كان المنزل مهدم، يتم إرسال التقرير مباشرة للمدير
    if (houseStatus === 'مهدم') {
      navigate('/user/damage-not-repaired', { state: { userData, isDestroyed: true } });
    }
    // إذا كان متضرر ويحتاج كشف مهندس - توجيه لصفحة خاصة
    else if (houseStatus === 'مطلوب كشف من مهندس') {
      navigate('/user/engineer-inspection', { state: { userData } });
    }
    // إذا كان متضرر وتم الإصلاح
    else if (houseStatus === 'متضرر' && repairStatus === 'قمت بإصلاح المنزل') {
      navigate('/user/damage-repaired', { state: { userData } });
    } 
    // إذا كان متضرر ولم يتم الإصلاح بعد
    else if (houseStatus === 'متضرر' && repairStatus === 'لم أتمكن من إصلاح المنزل بعد') {
      navigate('/user/damage-not-repaired', { state: { userData } });
    } 
    // حالة افتراضية
    else {
      navigate('/user/profile');
    }
  };

  return (
    <div className="user-auth-container">
      {/* Background Image with Overlay */}
      <div className="user-auth-background">
        <img
          src="https://images.unsplash.com/photo-1681566820368-178ff736fa3f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjByZWNvbnN0cnVjdGlvbnxlbnwxfHx8fDE3NjM1NjMwODd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="خلفية"
          className="user-auth-bg-image"
        />
        <div className="user-auth-overlay"></div>
      </div>

      {/* Decorative Elements */}
      <div className="user-auth-glow-top"></div>
      <div className="user-auth-glow-bottom"></div>
      <div className="user-auth-geo-1"></div>
      <div className="user-auth-geo-2"></div>
      <div className="user-auth-geo-3"></div>

      {/* Main Content */}
      <div className="user-auth-content">
        {/* Logo/Header Section */}
        <div className="user-auth-header">
          <div className="user-auth-logo">
            <div className="user-auth-logo-icon">
              <Home style={{ width: '1.5rem', height: '1.5rem', color: '#fecaca', transform: 'rotate(-45deg)' }} />
            </div>
          </div>
          <h1 className="user-auth-title">
            نبضهم حجرُ الأساس
          </h1>
          <div className="user-auth-divider">
            <div className="user-auth-divider-line"></div>
            <div className="user-auth-divider-diamond"></div>
            <div className="user-auth-divider-line"></div>
          </div>
          <p className="user-auth-subtitle">من دمهم نُعيد الحية</p>
        </div>

        {/* Auth Card */}
        <div className="user-auth-card">
          <div className="user-auth-card-header">
            <div className="user-auth-card-title-wrapper">
              <Users style={{ width: '1.25rem', height: '1.25rem' }} />
              <h2 className="user-auth-card-title">بوابة المتضررين</h2>
            </div>
            <p className="user-auth-card-description">
              {activeTab === 'login' 
                ? 'سجل دخولك للوصول إلى حسابك' 
                : 'سجل بياناتك للحصول عى الدعم والمساعدة'}
            </p>
          </div>
          
          <div className="user-auth-card-content">
            {/* Tabs */}
            <div className="user-auth-tabs-list">
              <button 
                className={`user-auth-tab-trigger ${activeTab === 'login' ? 'active' : ''}`}
                onClick={() => setActiveTab('login')}
              >
                تسجيل الدخول
              </button>
              <button 
                className={`user-auth-tab-trigger ${activeTab === 'register' ? 'active' : ''}`}
                onClick={() => setActiveTab('register')}
              >
                إنشاء حساب
              </button>
            </div>

            {/* Login Form */}
            {activeTab === 'login' && (
              <form onSubmit={handleLogin} className="user-auth-form">
                <div className="user-auth-form-group">
                  <label htmlFor="login-email" className="user-auth-label">
                    <Mail className="user-auth-label-icon" />
                    البريد الإلكتروني أو اسم المستخدم
                  </label>
                  <input
                    id="login-email"
                    name="login-email"
                    type="text"
                    placeholder="أدخل بريدك الإلكتروني أو اسم المستخدم"
                    className="user-auth-input"
                    required
                  />
                </div>

                <div className="user-auth-form-group">
                  <label htmlFor="login-password" className="user-auth-label">
                    <Lock className="user-auth-label-icon" />
                    كلمة الرور
                  </label>
                  <input
                    id="login-password"
                    name="login-password"
                    type="password"
                    placeholder="أدخل كلمة المرور"
                    className="user-auth-input"
                    required
                  />
                </div>

                <div className="user-auth-forgot-password">
                  <a href="#" className="user-auth-link">
                    نسيت كلمة المرور؟
                  </a>
                </div>

                <button type="submit" className="user-auth-submit-btn">
                  تسجيل الدخول
                </button>

                {loginError && (
                  <div className="user-auth-error">
                    <AlertCircle style={{ width: '1rem', height: '1rem' }} />
                    <span>{loginError}</span>
                  </div>
                )}
              </form>
            )}

            {/* Register Form */}
            {activeTab === 'register' && (
              <form onSubmit={handleRegister} className="user-auth-form">
                {/* Email */}
                <div className="user-auth-form-group">
                  <label htmlFor="register-email" className="user-auth-label">
                    <Mail className="user-auth-label-icon" />
                    البريد الإلكتروني
                  </label>
                  <input
                    id="register-email"
                    name="register-email"
                    type="email"
                    placeholder="example@email.com"
                    className="user-auth-input"
                    required
                  />
                </div>

                {/* Username */}
                <div className="user-auth-form-group">
                  <label htmlFor="username" className="user-auth-label">
                    <User className="user-auth-label-icon" />
                    اسم المستخدم
                  </label>
                  <input
                    id="username"
                    name="username"
                    type="text"
                    placeholder="اسم المستخدم"
                    className="user-auth-input"
                    required
                  />
                </div>

                {/* Password */}
                <div className="user-auth-form-group">
                  <label htmlFor="register-password" className="user-auth-label">
                    <Lock className="user-auth-label-icon" />
                    كلمة المرور
                  </label>
                  <input
                    id="register-password"
                    name="password"
                    type="password"
                    placeholder="أنشئ كلمة مرور قوية"
                    className="user-auth-input"
                    required
                  />
                </div>

                {/* الاسم، اسم الأب، العائلة */}
                <div className="user-auth-form-row-3">
                  <div className="user-auth-form-group">
                    <label htmlFor="first-name" className="user-auth-label">
                      <User className="user-auth-label-icon" />
                      الاسم
                    </label>
                    <input
                      id="first-name"
                      name="first-name"
                      type="text"
                      placeholder="الاسم"
                      className="user-auth-input"
                      required
                    />
                  </div>

                  <div className="user-auth-form-group">
                    <label htmlFor="father-name" className="user-auth-label">
                      اسم الأب
                    </label>
                    <input
                      id="father-name"
                      name="father-name"
                      type="text"
                      placeholder="اسم الأب"
                      className="user-auth-input"
                      required
                    />
                  </div>

                  <div className="user-auth-form-group">
                    <label htmlFor="last-name" className="user-auth-label">
                      العائلة
                    </label>
                    <input
                      id="last-name"
                      name="last-name"
                      type="text"
                      placeholder="العائلة"
                      className="user-auth-input"
                      required
                    />
                  </div>
                </div>

                {/* رم الهاتف */}
                <div className="user-auth-form-group">
                  <label htmlFor="phone" className="user-auth-label">
                    <Phone className="user-auth-label-icon" />
                    رقم الهاتف
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+970 XX XXX XXXX"
                    className="user-auth-input"
                    required
                  />
                </div>

                {/* اسم البلدة */}
                <div className="user-auth-form-group">
                  <label htmlFor="city" className="user-auth-label">
                    <Building className="user-auth-label-icon" />
                    اسم البلدة
                  </label>
                  <input
                    id="city"
                    name="city"
                    type="text"
                    placeholder="اسم البلدة"
                    className="user-auth-input"
                    required
                  />
                </div>

                {/* العنوان بالتفصيل */}
                <div className="user-auth-form-group">
                  <label htmlFor="address" className="user-auth-label">
                    <MapPin className="user-auth-label-icon" />
                    العنوان بالتفصيل
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    placeholder="العنوان التفصيلي (الشارع، رقم المنزل، إلخ)"
                    className="user-auth-textarea"
                    rows="3"
                    required
                  ></textarea>
                </div>

                {/* صورة الهوية */}
                <div className="user-auth-form-group">
                  <label htmlFor="id-photo" className="user-auth-label">
                    <Upload className="user-auth-label-icon" />
                    صورة الهوية
                  </label>
                  <div className="user-auth-file-input-wrapper">
                    <input
                      id="id-photo"
                      type="file"
                      accept="image/*"
                      className="user-auth-file-input"
                      required
                      onChange={(e) => handleImageChange(e, setIdPhotoPreview)}
                    />
                    <label htmlFor="id-photo" className="user-auth-file-label">
                      <Upload style={{ width: '1rem', height: '1rem' }} />
                      <span>اختر صورة الهوية</span>
                    </label>
                  </div>
                  {idPhotoPreview && (
                    <div className="user-auth-preview">
                      <img
                        src={idPhotoPreview}
                        alt="Preview"
                        className="user-auth-preview-image"
                      />
                    </div>
                  )}
                </div>

                {/* وثيقة الملكية */}
                <div className="user-auth-form-group">
                  <label htmlFor="ownership-doc" className="user-auth-label">
                    <Upload className="user-auth-label-icon" />
                    تصوير وثيقة الملكية للمنزل
                  </label>
                  <div className="user-auth-file-input-wrapper">
                    <input
                      id="ownership-doc"
                      type="file"
                      accept="image/*"
                      className="user-auth-file-input"
                      required
                      onChange={(e) => handleImageChange(e, setOwnershipDocPreview)}
                    />
                    <label htmlFor="ownership-doc" className="user-auth-file-label">
                      <Upload style={{ width: '1rem', height: '1rem' }} />
                      <span>اختر صورة وثيقة الملكية</span>
                    </label>
                  </div>
                  {ownershipDocPreview && (
                    <div className="user-auth-preview">
                      <img
                        src={ownershipDocPreview}
                        alt="Preview"
                        className="user-auth-preview-image"
                      />
                    </div>
                  )}
                </div>

                {/* حالة المنزل */}
                <div className="user-auth-form-group">
                  <label className="user-auth-label">
                    <FileText className="user-auth-label-icon" />
                    حالة المنزل
                  </label>
                  <div className="user-auth-radio-group">
                    <label className="user-auth-radio-label">
                      <input
                        type="radio"
                        name="house-status"
                        value="مهدم"
                        className="user-auth-radio"
                        required
                        onChange={(e) => setHouseStatus(e.target.value)}
                      />
                      <span>مهدم</span>
                    </label>
                    <label className="user-auth-radio-label">
                      <input
                        type="radio"
                        name="house-status"
                        value="متضرر"
                        className="user-auth-radio"
                        required
                        onChange={(e) => setHouseStatus(e.target.value)}
                      />
                      <span>متضرر</span>
                    </label>
                    <label className="user-auth-radio-label">
                      <input
                        type="radio"
                        name="house-status"
                        value="مطلوب كشف من مهندس"
                        className="user-auth-radio"
                        required
                        onChange={(e) => setHouseStatus(e.target.value)}
                      />
                      <span>مطلوب كشف من مهندس</span>
                    </label>
                  </div>
                </div>

                {/* حالة إصلاح المنزل */}
                {houseStatus === 'متضرر' && (
                  <div className="user-auth-form-group">
                    <label className="user-auth-label">
                      <FileText className="user-auth-label-icon" />
                      حالة إصلاح المنزل
                    </label>
                    <div className="user-auth-radio-group">
                      <label className="user-auth-radio-label">
                        <input
                          type="radio"
                          name="repair-status"
                          value="قمت بإصلاح المنزل"
                          className="user-auth-radio"
                          required
                          onChange={(e) => setRepairStatus(e.target.value)}
                        />
                        <span>قمت بإصلاح المنزل</span>
                      </label>
                      <label className="user-auth-radio-label">
                        <input
                          type="radio"
                          name="repair-status"
                          value="لم أتمكن من إصلاح المنزل بعد"
                          className="user-auth-radio"
                          required
                          onChange={(e) => setRepairStatus(e.target.value)}
                        />
                        <span>لم أتمكن من إصلاح المنزل بعد</span>
                      </label>
                    </div>
                  </div>
                )}

                {/* صورة خريطة المنزل - يظهر فقط في حال مهدم */}
                {houseStatus === 'مهدم' && (
                  <div className="user-auth-form-group">
                    <label htmlFor="house-plan" className="user-auth-label">
                      <Upload className="user-auth-label-icon" />
                      صورة خريطة المنزل (بحال لا زالت موجودة)
                    </label>
                    <div className="user-auth-file-input-wrapper">
                      <input
                        id="house-plan"
                        type="file"
                        accept="image/*"
                        className="user-auth-file-input"
                        onChange={(e) => handleImageChange(e, setHousePlanPreview)}
                      />
                      <label htmlFor="house-plan" className="user-auth-file-label">
                        <Upload style={{ width: '1rem', height: '1rem' }} />
                        <span>اختر صورة خريطة المنزل</span>
                      </label>
                    </div>
                    {housePlanPreview && (
                      <div className="user-auth-preview">
                        <img
                          src={housePlanPreview}
                          alt="Preview"
                          className="user-auth-preview-image"
                        />
                      </div>
                    )}
                  </div>
                )}

                <button type="submit" className="user-auth-submit-btn">
                  تسجيل الحساب
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Back to Home Link */}
        <div className="user-auth-back-link">
          <button 
            onClick={() => navigate('/')}
            className="user-auth-back-btn"
          >
            <span>العودة للصفحة الرئيسية</span>
          </button>
        </div>
      </div>

      {/* Bottom Decorative Line */}
      <div className="user-auth-bottom-line"></div>
    </div>
  );
}