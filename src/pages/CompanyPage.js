import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Eye, Calendar, Clock } from 'lucide-react';
import { useData } from './DataContext';
import '../styles/CompanyPage.css';

export default function CompanyPage() {
  const navigate = useNavigate();
  const { getAcceptedReports } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);
  const [visitDate, setVisitDate] = useState('');
  const [visitTime, setVisitTime] = useState('');
  const [scheduledVisits, setScheduledVisits] = useState({});

  const acceptedReports = getAcceptedReports();

  const filteredReports = acceptedReports.filter(report => {
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      report.firstName?.toLowerCase().includes(searchLower) ||
      report.lastName?.toLowerCase().includes(searchLower) ||
      report.email?.toLowerCase().includes(searchLower) ||
      report.phone?.includes(searchTerm) ||
      report.city?.toLowerCase().includes(searchLower)
    );
  });

  const handleScheduleVisit = (reportId) => {
    if (!visitDate || !visitTime) {
      alert('يرجى اختيار التاريخ والوقت');
      return;
    }

    const existingVisits = Object.values(scheduledVisits);
    
    const sameDateTime = existingVisits.find(
      visit => visit.date === visitDate && visit.time === visitTime
    );
    
    if (sameDateTime) {
      alert('⚠️ لا يمكن جدولة زيارتين في نفس التاريخ والوقت!\nيرجى اختيار وقت آخر.');
      return;
    }

    const visitsOnSameDay = existingVisits.filter(visit => visit.date === visitDate);
    
    if (visitsOnSameDay.length >= 5) {
      alert('⚠️ تم الوصول للحد الأقصى من الزيارات في هذا اليوم!\nيمكن زيارة 5 منازل كحد أقصى في اليوم الواحد.\nيرجى اختيار يوم آخر.');
      return;
    }

    //Check time difference (at least 1.5 hours = 90 minutes)
    const newVisitDateTime = new Date(`${visitDate}T${visitTime}`);
    
    for (const visit of visitsOnSameDay) {
      const existingDateTime = new Date(`${visit.date}T${visit.time}`);
      const timeDifferenceMinutes = Math.abs(newVisitDateTime - existingDateTime) / (1000 * 60);
      
      if (timeDifferenceMinutes < 90) {
        alert('⚠️ يجب أن يكون هناك ساعة ونصف على الأقل بين الزيارات!\nالوقت المحجوز: ' + visit.time + '\nيرجى اختيار وقت آخر.');
        return;
      }
    }

    // All checks passed, schedule the visit
    setScheduledVisits({
      ...scheduledVisits,
      [reportId]: {
        date: visitDate,
        time: visitTime,
      }
    });

    alert(`✅ تم جدولة الزيارة بنجاح!\nالتاريخ: ${visitDate}\nالوقت: ${visitTime}`);
    setVisitDate('');
    setVisitTime('');
  };

  return (
    <div className="company-page">
      <div className="company-content">
        <h1 className="company-title">صفحة شركة التصليح</h1>
        
        {acceptedReports.length === 0 ? (
          <div>
            <p className="company-text">لا توجد تقارير مقبولة بعد</p>
            <button 
              onClick={() => navigate('/')}
              className="company-back-btn"
            >
              العودة للرئيسية
            </button>
          </div>
        ) : (
          <div className="company-reports-section">
            <p className="company-count">
              عدد التقارير المقبولة: {acceptedReports.length}
            </p>
            
            <div className="company-search-wrapper">
              <Search className="company-search-icon" />
              <input
                type="text"
                placeholder="ابحث بالاسم أو المدينة..."
                className="company-search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {filteredReports.length === 0 ? (
              <p className="company-text">لا توجد نتائج</p>
            ) : (
              <div className="company-reports-grid">
                {filteredReports.map((report) => (
                  <div key={report.id} className="company-report-card">
                    <h3 className="company-report-name">
                      {report.firstName} {report.fatherName} {report.lastName}
                    </h3>
                    <div className="company-report-info">
                      <p><span>البريد:</span> {report.email}</p>
                      <p><span>الهاتف:</span> {report.phone}</p>
                      <p><span>المدينة:</span> {report.city}</p>
                      <p><span>العنوان:</span> {report.address}</p>
                    </div>
                    <button
                      className="company-view-btn"
                      onClick={() => setSelectedReport(report)}
                    >
                      <Eye style={{ width: '1rem', height: '1rem' }} />
                      <span>عرض التفاصيل</span>
                    </button>
                    
                    {/* Schedule Visit Form */}
                    <div className="company-schedule-visit">
                      <div style={{ position: 'relative' }}>
                        <Calendar className="company-schedule-icon" style={{ right: '0.75rem' }} />
                        <input
                          type="date"
                          className="company-schedule-input"
                          value={scheduledVisits[report.id]?.date || visitDate}
                          onChange={(e) => setVisitDate(e.target.value)}
                          placeholder="التاريخ"
                        />
                      </div>
                      <div style={{ position: 'relative' }}>
                        <Clock className="company-schedule-icon" style={{ right: '0.75rem' }} />
                        <input
                          type="time"
                          className="company-schedule-input"
                          value={scheduledVisits[report.id]?.time || visitTime}
                          onChange={(e) => setVisitTime(e.target.value)}
                          placeholder="الوقت"
                        />
                      </div>
                      {scheduledVisits[report.id] ? (
                        <div className="company-scheduled-info">
                          <p>✓ تم جدولة الزيارة</p>
                          <p>{scheduledVisits[report.id].date} - {scheduledVisits[report.id].time}</p>
                        </div>
                      ) : (
                        <button
                          className="company-schedule-btn"
                          onClick={() => handleScheduleVisit(report.id)}
                        >
                          جدولة الزيارة
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button 
              onClick={() => navigate('/')}
              className="company-back-btn"
            >
              العودة للرئيسية
            </button>
          </div>
        )}
      </div>

      {/* Report Details Modal */}
      {selectedReport && (
        <div className="company-modal-overlay" onClick={() => setSelectedReport(null)}>
          <div className="company-modal" onClick={(e) => e.stopPropagation()}>
            <div className="company-modal-header">
              <h2 className="company-modal-title">تفاصيل التقرير</h2>
              <button 
                className="company-modal-close"
                onClick={() => setSelectedReport(null)}
              >
                ×
              </button>
            </div>

            <div className="company-modal-content">
              <div className="company-modal-section">
                <h3>المعلومات الشخصية</h3>
                <p><strong>الاسم:</strong> {selectedReport.firstName} {selectedReport.fatherName} {selectedReport.lastName}</p>
                <p><strong>البريد:</strong> {selectedReport.email}</p>
                <p><strong>الهاتف:</strong> {selectedReport.phone}</p>
                <p><strong>المدينة:</strong> {selectedReport.city}</p>
                <p><strong>العنوان:</strong> {selectedReport.address}</p>
              </div>

              <div className="company-modal-section">
                <h3>حالة المنزل</h3>
                <p><strong>الحالة:</strong> {selectedReport.houseStatus}</p>
                {selectedReport.repairStatus && (
                  <p><strong>حالة الإصلاح:</strong> {selectedReport.repairStatus}</p>
                )}
              </div>

              {selectedReport.damageDescription && (
                <div className="company-modal-section">
                  <h3>وصف الأضرار</h3>
                  <p>{selectedReport.damageDescription}</p>
                </div>
              )}

              {selectedReport.damageImages && selectedReport.damageImages.length > 0 && (
                <div className="company-modal-section">
                  <h3>صور الأضرار</h3>
                  <div className="company-modal-images">
                    {selectedReport.damageImages.map((img, index) => (
                      <img key={index} src={img} alt={`ضرر ${index + 1}`} />
                    ))}
                  </div>
                </div>
              )}

              {selectedReport.beforeImages && selectedReport.beforeImages.length > 0 && (
                <div className="company-modal-section">
                  <h3>صور قبل الإصلاح</h3>
                  <div className="company-modal-images">
                    {selectedReport.beforeImages.map((img, index) => (
                      <img key={index} src={img} alt={`قبل ${index + 1}`} />
                    ))}
                  </div>
                </div>
              )}

              {selectedReport.invoiceImages && selectedReport.invoiceImages.length > 0 && (
                <div className="company-modal-section">
                  <h3>صور الفواتير</h3>
                  <div className="company-modal-images">
                    {selectedReport.invoiceImages.map((img, index) => (
                      <img key={index} src={img} alt={`فاتورة ${index + 1}`} />
                    ))}
                  </div>
                </div>
              )}

              {selectedReport.afterImages && selectedReport.afterImages.length > 0 && (
                <div className="company-modal-section">
                  <h3>صور بعد الإصلاح</h3>
                  <div className="company-modal-images">
                    {selectedReport.afterImages.map((img, index) => (
                      <img key={index} src={img} alt={`بعد ${index + 1}`} />
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}