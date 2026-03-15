import React, { useEffect, useState } from 'react';
import { getReports } from '../api/client';
import { useAuthStore } from '../store/useAuthStore';
import './ReportsListPage.css';

export const ReportsListPage = () => {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = useAuthStore((state) => state.token);

  // 1. הגדרת ה-State של המסננים
  const [filters, setFilters] = useState({
    agentCode: '',
    urgency: '',
    category: ''
  });

  const fetchReports = async () => {
    try {
      setLoading(true);
      // שליחת המסננים ל-API
      const data = await getReports(token!, filters);
      setReports(data);
    } catch (err) {
      console.error('Failed to fetch reports', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReports();
  }, [filters]); // בכל פעם שמסנן משתנה, הוא מושך נתונים מחדש

  return (
    <div className="reports-list-container">
      <h2>ניהול דיווחים (אדמין)</h2>

      {/* 2. הוספת ממשק המסננים */}
      <div className="filters-section">
        <input 
          type="text" 
          placeholder="חפש לפי קוד סוכן..." 
          value={filters.agentCode}
          onChange={(e) => setFilters({...filters, agentCode: e.target.value})}
        />

        <select 
          value={filters.urgency} 
          onChange={(e) => setFilters({...filters, urgency: e.target.value})}
        >
          <option value="">כל רמות הדחיפות</option>
          <option value="low">נמוכה</option>
          <option value="medium">בינונית</option>
          <option value="high">גבוהה</option>
        </select>

        <select 
          value={filters.category} 
          onChange={(e) => setFilters({...filters, category: e.target.value})}
        >
          <option value="">כל הקטגוריות</option>
          <option value="intelligence">מודיעין</option>
          <option value="logistics">לוגיסטיקה</option>
          <option value="alert">התרעה</option>
        </select>

        <button onClick={fetchReports} className="refresh-btn">רענן</button>
      </div>

      {/* הטבלה שלך מתחת... */}
      {loading ? <p>טוען נתונים...</p> : (
        <table className="reports-table">
          <thead>
            <tr>
              <th>תאריך</th>
              <th>סוכן</th>
              <th>קטגוריה</th>
              <th>דחיפות</th>
              <th>הודעה</th>
              <th>תמונה</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((report: any) => (
              <tr key={report._id}>
                <td>{new Date(report.createdAt).toLocaleString('he-IL')}</td>
                <td>{report.agentCode}</td>
                <td>{report.category}</td>
                <td className={`urgency-${report.urgency}`}>{report.urgency}</td>
                <td>{report.message}</td>
                <td>
                  {report.imageUrl && (
                    <a href={`http://localhost:3001${report.imageUrl}`} target="_blank">צפה</a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};