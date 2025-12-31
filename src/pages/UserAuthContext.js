/**
 * UserAuthContext.js
 * سياق مصادقة المستخدمين - يدير تسجيل الدخول والخروج للمستخدمين (المتضررين)
 * يحتوي على قاعدة بيانات تجريبية للمستخدمين ويحفظ الجلسة في localStorage
 */

import { createContext, useContext, useState, useEffect } from 'react';

const UserAuthContext = createContext();

export const useUserAuth = () => {
  const context = useContext(UserAuthContext);
  if (!context) {
    throw new Error('useUserAuth must be used within UserAuthProvider');
  }
  return context;
};

export const UserAuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // قاعدة بيانات وهمية للمستخدمين (يمكن استبدالها بـ API حقيقي)
  const users = [
    { 
      id: 1, 
      username: 'user1', 
      email: 'user1@example.com',
      password: '123456',
      firstName: 'أحمد',
      fatherName: 'محمد',
      lastName: 'محمود',
      phone: '+961 81942069',
      city: 'صور',
      address: 'حي الرمال، شارع الجلاء، بناية رقم 15',
      houseStatus: 'متضرر',
      repairStatus: 'لم أتمكن من إصلاح المنزل بعد',
      registrationDate: '2024-01-15',
      // تقرير الأضرار الم��عبأ مسبقاً
      damageReport: {
        status: 'قيد المراجعة', // 'قيد المراجعة' | 'مقبول' | 'مرفوض'
        submissionDate: '2024-01-15',
        images: [
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
          'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800',
          'https://images.unsplash.com/photo-1596008194705-2091cd6764d4?w=800'
        ],
        description: 'تضرر في السقف والجدران بسبب القصف، يحتاج إلى إصلاح شامل للغرف الرئيسية',
        estimatedCost: '15000',
        rejectionReason: null
      }
    },
    { 
      id: 2, 
      username: 'user2', 
      email: 'user2@example.com',
      password: '123456',
      firstName: 'محمد',
      fatherName: 'علي',
      lastName: 'حسن',
      phone: '+961 81942070',
      city: 'النبطية',
      address: 'شارع المدارس، مقابل مستشفى النبطية',
      houseStatus: 'مهدم',
      repairStatus: '',
      registrationDate: '2024-01-20',
      // تقرير الأضرار المُعبأ مسبقاً
      damageReport: {
        status: 'مقبول',
        submissionDate: '2024-01-20',
        approvalDate: '2024-01-25',
        images: [
          'https://images.unsplash.com/photo-1590736969955-71cc94901144?w=800',
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
          'https://images.unsplash.com/photo-1596008194705-2091cd6764d4?w=800',
          'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800'
        ],
        description: 'المنزل مهدم بالكامل بسبب القصف المباشر، يحتاج إلى إعادة بناء كاملة',
        estimatedCost: '50000',
        rejectionReason: null,
        // بيانات إضافية للمنازل المهدمة
        engineerVisit: {
          scheduled: true,
          date: '2024-02-15',
          time: '10:00',
          engineerName: 'المهندس خالد أحمد',
          notes: 'تم جدولة الزيارة للتقييم النهائي'
        }
      }
    },
    { 
      id: 3, 
      username: 'user3', 
      email: 'user3@example.com',
      password: '123456',
      firstName: 'فاطمة',
      fatherName: 'حسين',
      lastName: 'عباس',
      phone: '+961 81942071',
      city: 'بنت جبيل',
      address: 'حي السوق، قرب الساحة العامة',
      houseStatus: 'متضرر',
      repairStatus: 'قمت بإصلاح المنزل',
      registrationDate: '2024-02-01',
      // تقرير الأضرار المُعبأ مسبقاً
      damageReport: {
        status: 'مقبول',
        submissionDate: '2024-02-01',
        approvalDate: '2024-02-05',
        images: [
          'https://images.unsplash.com/photo-1596008194705-2091cd6764d4?w=800',
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'
        ],
        description: 'تضرر في النوافذ والأبواب، تم إصلاحها بالكامل',
        estimatedCost: '8000',
        actualCost: '7500',
        repairCompletionDate: '2024-02-20',
        rejectionReason: null,
        // صور بعد الإصلاح
        repairImages: [
          'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
          'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800'
        ],
        repairNotes: 'تم إصلاح جميع النوافذ والأبواب، المنزل أصبح صالحاً للسكن'
      }
    },
    { 
      id: 4, 
      username: 'user4', 
      email: 'user4@example.com',
      password: '123456',
      firstName: 'علي',
      fatherName: 'حسن',
      lastName: 'صالح',
      phone: '+961 81942072',
      city: 'صور',
      address: 'حي البراد، شارع الكورنيش',
      houseStatus: 'متضرر',
      repairStatus: 'لم أتمكن من إصلاح المنزل بعد',
      registrationDate: '2024-02-10',
      // تقرير الأضرار المرفوض
      damageReport: {
        status: 'مرفوض',
        submissionDate: '2024-02-10',
        rejectionDate: '2024-02-12',
        images: [
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800'
        ],
        description: 'أضرار طفيفة في الطلاء الخارجي',
        estimatedCost: '2000',
        rejectionReason: 'الأضرار المذكورة لا تندرج ضمن معايير البرنامج. الأضرار طفيفة ولا تؤثر على السلامة الهيكلية للمنزل. يرجى مراجعة معايير القبول.'
      }
    }
  ];

  // تسجيل الدخول
  const login = (emailOrUsername, password) => {
    const foundUser = users.find(
      (u) => (u.email === emailOrUsername || u.username === emailOrUsername) && u.password === password
    );

    if (foundUser) {
      // إنشاء نسخة من المستخدم بدون كلمة المرور
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      
      // حفظ المستخدم في localStorage للحفاظ على الجلسة
      localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      
      return true;
    }
    return false;
  };

  // تسجيل الخروج
  const logout = () => {
    setUser(null);
    localStorage.removeItem('currentUser');
  };

  // التحقق من وجود مستخدم محفوظ عند تحميل الصفحة
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const value = {
    user,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return (
    <UserAuthContext.Provider value={value}>
      {children}
    </UserAuthContext.Provider>
  );
};