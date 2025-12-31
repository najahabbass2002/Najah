// DataContext.js
// سياق البيانات الرئيسي - يدير جميع تقارير المتضررين (المعلقة، المقبولة، المرفوضة)
// يوفر وظائف لإضافة، قبول، ورفض التقارير ومشاركتها بين جميع صفحات التطبيق

import { createContext, useContext, useState } from 'react';
import { dummyReports } from './ManagerData';

const DataContext = createContext();

export function DataProvider({ children }) {
  const [userData, setUserData] = useState(null);
  const [damageReports, setDamageReports] = useState(dummyReports);

  const addUserData = (data) => {
    setUserData(data);
  };

  const addDamageReport = (report) => {
    setDamageReports([...damageReports, { ...report, id: Date.now(), status: 'pending' }]);
  };

  const updateReportStatus = (reportId, status, rejectionReason = null) => {
    setDamageReports(damageReports.map(report => 
      report.id === reportId 
        ? { ...report, status, rejectionReason, reviewedAt: Date.now() }
        : report
    ));
  };

  const getAcceptedReports = () => {
    return damageReports.filter(report => report.status === 'accepted');
  };

  const getPendingReports = () => {
    return damageReports.filter(report => report.status === 'pending');
  };

  const getRejectedReports = () => {
    return damageReports.filter(report => report.status === 'rejected');
  };

  return (
    <DataContext.Provider value={{ 
      userData, 
      addUserData, 
      damageReports, 
      addDamageReport,
      updateReportStatus,
      getAcceptedReports,
      getPendingReports,
      getRejectedReports
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
}
