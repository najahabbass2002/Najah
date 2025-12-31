// ManagerPage.js
// صفحة لوحة تحكم المدير - مراجعة وقبول/رفض تقارير المتضررين
// يعرض التقارير المعلقة مع إمكانية البحث والفلترة والموافقة أو الرفض مع سبب الرفض

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, LogOut, Users, Search, FileText, Eye, CheckCircle, XCircle } from 'lucide-react';
import { useData } from './DataContext';
import '../styles/ManagerPage.css';

export default function ManagerPage() {
  const navigate = useNavigate();
  const { damageReports, updateReportStatus } = useData();
  
  const pendingReports = damageReports.filter(report => report.status === 'pending');
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedReport, setSelectedReport] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [filterStatus, setFilterStatus] = useState('pending'); // 'pending', 'accepted', 'rejected'

  const filteredReports = damageReports.filter(report => {
    // Filter by status first
    if (report.status !== filterStatus) return false;
    
    // Then filter by search term
    if (!searchTerm) return true;
    const searchLower = searchTerm.toLowerCase();
    return (
      report.firstName?.toLowerCase().includes(searchLower) ||
      report.lastName?.toLowerCase().includes(searchLower) ||
      report.phone?.toLowerCase().includes(searchLower) ||
      report.email?.toLowerCase().includes(searchLower) ||
      report.city?.toLowerCase().includes(searchLower)
    );
  });

  const handleViewReport = (report) => {
    setSelectedReport(report);
    setShowModal(true);
  };

  const handleAccept = (reportId) => {
    updateReportStatus(reportId, 'accepted');
    setShowModal(false);
    setSelectedReport(null);
  };

  const handleRejectClick = (report) => {
    setSelectedReport(report);
    setShowRejectModal(true);
  };

  const handleRejectConfirm = () => {
    if (!rejectionReason.trim()) {
      alert('الرجاء إدخال سبب الرفض');
      return;
    }
    updateReportStatus(selectedReport.id, 'rejected', rejectionReason);
    setShowRejectModal(false);
    setShowModal(false);
    setSelectedReport(null);
    setRejectionReason('');
  };

  return (
    <div className="manager-page">
      {/* Header */}
      <header className="manager-header">
        <button 
          className="manager-home-btn"
          onClick={() => navigate('/')}
        >
          <Home className="manager-icon" />
          <span>الرئيسية</span>
        </button>
        
        <div className="manager-title-section">
          <Users className="manager-title-icon" />
          <h1 className="manager-title">لوحة تحكم المدير</h1>
        </div>

        <button 
          className="manager-logout-btn"
          onClick={() => navigate('/portal')}
        >
          <LogOut className="manager-icon" />
          <span>تسجيل الخروج</span>
        </button>
      </header>

      <div className="manager-container">
        {/* Statistics */}
        <div className="manager-stats">
          <div 
            className={`manager-stat-card ${filterStatus === 'pending' ? 'active' : ''}`}
            onClick={() => setFilterStatus('pending')}
          >
            <FileText className="manager-stat-icon pending" />
            <div className="manager-stat-info">
              <h3 className="manager-stat-title">التقارير المعلقة</h3>
              <p className="manager-stat-number">{pendingReports.length}</p>
            </div>
          </div>
          
          <div 
            className={`manager-stat-card ${filterStatus === 'accepted' ? 'active' : ''}`}
            onClick={() => setFilterStatus('accepted')}
          >
            <CheckCircle className="manager-stat-icon accepted" />
            <div className="manager-stat-info">
              <h3 className="manager-stat-title">التقارير المقبولة</h3>
              <p className="manager-stat-number">
                {damageReports.filter(r => r.status === 'accepted').length}
              </p>
            </div>
          </div>
          
          <div 
            className={`manager-stat-card ${filterStatus === 'rejected' ? 'active' : ''}`}
            onClick={() => setFilterStatus('rejected')}
          >
            <XCircle className="manager-stat-icon rejected" />
            <div className="manager-stat-info">
              <h3 className="manager-stat-title">التقارير المرفوضة</h3>
              <p className="manager-stat-number">
                {damageReports.filter(r => r.status === 'rejected').length}
              </p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="manager-search-container">
          <Search className="manager-search-icon" />
          <input
            type="text"
            placeholder="ابحث بالاسم، الهاتف، البريد الإلكتروني، أو المدينة..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="manager-search-input"
          />
        </div>

        {/* Reports List */}
        <div className="manager-section">
          <h2 className="manager-section-title">
            <FileText className="manager-section-icon" />
            {filterStatus === 'pending' && `التقارير المعلقة (${filteredReports.length})`}
            {filterStatus === 'accepted' && `التقارير المقبولة (${filteredReports.length})`}
            {filterStatus === 'rejected' && `التقارير المرفوضة (${filteredReports.length})`}
          </h2>
          
          {filteredReports.length === 0 ? (
            <div className="manager-empty-state">
              <FileText className="manager-empty-icon" />
              <p className="manager-empty-text">
                {searchTerm ? 'لا توجد نتائج للبحث' : 
                  filterStatus === 'pending' ? 'لا توجد تقارير معلقة حالياً' :
                  filterStatus === 'accepted' ? 'لا توجد تقارير مقبولة حالياً' :
                  'لا توجد تقارير مرفوضة حالياً'}
              </p>
            </div>
          ) : (
            <div className="manager-reports-grid">
              {filteredReports.map((report) => (
                <div key={report.id} className="manager-report-card">
                  <div className="manager-report-header">
                    <div className="manager-report-user-info">
                      <h3 className="manager-report-name">
                        {report.firstName} {report.fatherName} {report.lastName}
                      </h3>
                      <p className="manager-report-detail">{report.phone}</p>
                    </div>
                    <span className={`manager-status-badge ${report.status}`}>
                      {report.status === 'pending' && 'معلق'}
                      {report.status === 'accepted' && 'مقبول'}
                      {report.status === 'rejected' && 'مرفوض'}
                    </span>
                  </div>

                  <div className="manager-report-body">
                    <div className="manager-report-info-row">
                      <span className="manager-report-label">المدينة:</span>
                      <span className="manager-report-value">{report.city}</span>
                    </div>
                    <div className="manager-report-info-row">
                      <span className="manager-report-label">حالة المنزل:</span>
                      <span className="manager-report-value">{report.houseStatus}</span>
                    </div>
                    {report.repairStatus && (
                      <div className="manager-report-info-row">
                        <span className="manager-report-label">حالة الإصلاح:</span>
                        <span className="manager-report-value">{report.repairStatus}</span>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => handleViewReport(report)}
                    className="manager-view-btn"
                  >
                    <Eye className="manager-btn-icon" />
                    عرض التفاصيل
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Report Details Modal */}
      {showModal && selectedReport && (
        <div className="manager-modal-overlay" onClick={() => setShowModal(false)}>
          <div className="manager-modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="manager-modal-header">
              <h2 className="manager-modal-title">تفاصيل التقرير</h2>
              <button
                className="manager-modal-close"
                onClick={() => setShowModal(false)}
              >
                ×
              </button>
            </div>

            <div className="manager-modal-body">
              <div className="manager-modal-section">
                <h3 className="manager-modal-section-title">المعلومات الشخصية</h3>
                <div className="manager-modal-info-grid">
                  <div className="manager-modal-info-item">
                    <span className="manager-modal-info-label">الاسم الكامل:</span>
                    <span className="manager-modal-info-value">
                      {selectedReport.firstName} {selectedReport.fatherName} {selectedReport.lastName}
                    </span>
                  </div>
                  <div className="manager-modal-info-item">
                    <span className="manager-modal-info-label">رقم الهاتف:</span>
                    <span className="manager-modal-info-value">{selectedReport.phone}</span>
                  </div>
                  <div className="manager-modal-info-item">
                    <span className="manager-modal-info-label">البريد الإلكتروني:</span>
                    <span className="manager-modal-info-value">{selectedReport.email}</span>
                  </div>
                  <div className="manager-modal-info-item">
                    <span className="manager-modal-info-label">المدينة:</span>
                    <span className="manager-modal-info-value">{selectedReport.city}</span>
                  </div>
                  <div className="manager-modal-info-item full-width">
                    <span className="manager-modal-info-label">العنوان:</span>
                    <span className="manager-modal-info-value">{selectedReport.address}</span>
                  </div>
                </div>
              </div>

              <div className="manager-modal-section">
                <h3 className="manager-modal-section-title">معلومات الأضرار</h3>
                <div className="manager-modal-info-grid">
                  <div className="manager-modal-info-item">
                    <span className="manager-modal-info-label">حالة المنزل:</span>
                    <span className="manager-modal-info-value">{selectedReport.houseStatus}</span>
                  </div>
                  {selectedReport.repairStatus && (
                    <div className="manager-modal-info-item">
                      <span className="manager-modal-info-label">حالة الإصلاح:</span>
                      <span className="manager-modal-info-value">{selectedReport.repairStatus}</span>
                    </div>
                  )}
                  <div className="manager-modal-info-item full-width">
                    <span className="manager-modal-info-label">وصف الأضرار:</span>
                    <p className="manager-modal-description">{selectedReport.damageDescription}</p>
                  </div>
                </div>
              </div>

              {/* Images */}
              {selectedReport.damageImages && selectedReport.damageImages.length > 0 && (
                <div className="manager-modal-section">
                  <h3 className="manager-modal-section-title">
                    صور الأضرار ({selectedReport.damageImages.length})
                  </h3>
                  <div className="manager-modal-images-grid">
                    {selectedReport.damageImages.map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`ضرر ${index + 1}`}
                        className="manager-modal-image"
                      />
                    ))}
                  </div>
                </div>
              )}

              {selectedReport.beforeImages && selectedReport.beforeImages.length > 0 && (
                <div className="manager-modal-section">
                  <h3 className="manager-modal-section-title">
                    صور قبل الإصلاح ({selectedReport.beforeImages.length})
                  </h3>
                  <div className="manager-modal-images-grid">
                    {selectedReport.beforeImages.map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`قبل ${index + 1}`}
                        className="manager-modal-image"
                      />
                    ))}
                  </div>
                </div>
              )}

              {selectedReport.invoiceImages && selectedReport.invoiceImages.length > 0 && (
                <div className="manager-modal-section">
                  <h3 className="manager-modal-section-title">
                    صور الفواتير ({selectedReport.invoiceImages.length})
                  </h3>
                  <div className="manager-modal-images-grid">
                    {selectedReport.invoiceImages.map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`فاتورة ${index + 1}`}
                        className="manager-modal-image"
                      />
                    ))}
                  </div>
                </div>
              )}

              {selectedReport.afterImages && selectedReport.afterImages.length > 0 && (
                <div className="manager-modal-section">
                  <h3 className="manager-modal-section-title">
                    صور بعد الإصلاح ({selectedReport.afterImages.length})
                  </h3>
                  <div className="manager-modal-images-grid">
                    {selectedReport.afterImages.map((img, index) => (
                      <img
                        key={index}
                        src={img}
                        alt={`بعد ${index + 1}`}
                        className="manager-modal-image"
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="manager-modal-footer">
              <button
                onClick={() => handleAccept(selectedReport.id)}
                className="manager-modal-btn accept"
              >
                <CheckCircle className="manager-btn-icon" />
                قبول التقرير
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  handleRejectClick(selectedReport);
                }}
                className="manager-modal-btn reject"
              >
                <XCircle className="manager-btn-icon" />
                رفض التقرير
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reject Reason Modal */}
      {showRejectModal && (
        <div className="manager-modal-overlay" onClick={() => setShowRejectModal(false)}>
          <div className="manager-reject-modal" onClick={(e) => e.stopPropagation()}>
            <h3 className="manager-reject-title">سبب رفض التقرير</h3>
            <textarea
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              placeholder="الرجاء إدخال سبب الرفض..."
              className="manager-reject-textarea"
              rows="4"
            />
            <div className="manager-reject-actions">
              <button
                onClick={handleRejectConfirm}
                className="manager-reject-confirm"
              >
                تأكيد الرفض
              </button>
              <button
                onClick={() => {
                  setShowRejectModal(false);
                  setRejectionReason('');
                }}
                className="manager-reject-cancel"
              >
                إلغاء
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}