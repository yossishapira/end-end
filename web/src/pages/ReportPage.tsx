import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import { createReport, uploadReportsCSV } from '../api/client';
import './ReportPage.css';

export const ReportPage = () => {
  const navigate = useNavigate();
  const { token, user } = useAuthStore();
  
  // States לטופס ידני
  const [category, setCategory] = useState('intelligence');
  const [urgency, setUrgency] = useState('medium');
  const [message, setMessage] = useState('');
  const [file, setFile] = useState<File | null>(null);
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // פונקציה לשליחת דיווח בודד
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const fd = new FormData();
      fd.append('category', category);
      fd.append('urgency', urgency);
      fd.append('message', message);
      if (file) fd.append('image', file);

      await createReport(fd, token!);
      alert('הדיווח נשלח בהצלחה!');
      navigate('/');
    } catch (err: any) {
      setError(err.message || 'שגיאה בשליחת הדיווח');
    } finally {
      setLoading(false);
    }
  };

  // פונקציה להעלאת קובץ CSV (מחוץ לפורם הידני)
  const handleCsvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const csvFile = e.target.files?.[0];
    if (!csvFile) return;

    const formData = new FormData();
    formData.append('csvFile', csvFile);

    try {
      setLoading(true);
      await uploadReportsCSV(formData, token!);
      alert('כל הדיווחים מהקובץ הועלו בהצלחה!');
      navigate('/');
    } catch (err: any) {
      alert('שגיאה בהעלאת ה-CSV. וודא שהקובץ תקין.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="report-page-wrapper">
      <div className="report-card">
        <h2>דיווח מבצעי חדש</h2>
        <p className="user-info">מדווח: <strong>{user?.fullName}</strong> ({user?.agentCode})</p>
        
        {/* טופס ידני - שדות החובה חלים רק כאן */}
        <form onSubmit={handleSubmit} className="manual-form">
          <div className="form-group">
            <label>קטגוריה:</label>
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option value="intelligence">מודיעין</option>
              <option value="logistics">לוגיסטיקה</option>
              <option value="alert">התרעה</option>
            </select>
          </div>

          <div className="form-group">
            <label>דחיפות:</label>
            <select value={urgency} onChange={(e) => setUrgency(e.target.value)}>
              <option value="low">נמוכה</option>
              <option value="medium">בינונית</option>
              <option value="high">גבוהה</option>
            </select>
          </div>

          <div className="form-group">
            <label>תיאור המקרה:</label>
            <textarea 
              value={message} 
              onChange={(e) => setMessage(e.target.value)} 
              required 
              placeholder="פרט כאן את הדיווח..."
            />
          </div>

          <div className="form-group">
            <label>הוכחה מצולמת (אופציונלי):</label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={(e) => setFile(e.target.files?.[0] || null)} 
            />
          </div>

          {error && <p className="error-msg">{error}</p>}

          <div className="button-group">
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'שולח...' : 'שלח דיווח'}
            </button>
            <button type="button" className="btn-secondary" onClick={() => navigate('/')}>
              ביטול
            </button>
          </div>
        </form>

        <div className="divider">
          <span>או דווח במרוכז</span>
        </div>

        {/* אזור ה-CSV - מחוץ לטופס כדי לא להפעיל required */}
        <div className="csv-upload-zone">
          <p>העלאת קובץ CSV עם מספר דיווחים:</p>
          <label className="csv-upload-btn">
            {loading ? 'מעבד...' : 'בחר קובץ CSV'}
            <input 
              type="file" 
              accept=".csv" 
              onChange={handleCsvUpload} 
              disabled={loading}
              hidden 
            />
          </label>
        </div>
      </div>
    </div>
  );
};