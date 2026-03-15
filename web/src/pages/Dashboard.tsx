import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import './Dashboard.css';

export const Dashboard = () => {
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const navigate = useNavigate();

  return (
    <div className="dashboard-container">
      <div className="navbar">
        <h2>מערכת ניהול סוכנים</h2>
        <div className="navbar-left">
          <span className="user-name">{user?.fullName}</span>
          <button className="logout-button" onClick={logout}>התנתק</button>
        </div>
      </div>

      <div className="content">
        <h1>שלום {user?.fullName}!</h1>

        <div className="menu-grid">
          {/* כפתור דיווח - הולך לדף הדיווח שבנינו */}
          <div className="menu-item" onClick={() =>{console.log("נלחץ");
           navigate('/report')}}>
            <h3>דיווח חדש</h3>
          </div>

          {/* כפתור היסטוריה - הולך לרשימת הדיווחים */}
          <div className="menu-item" onClick={() => navigate('/reports')}>
            <h3>היסטוריית דיווחים</h3>
          </div>
          
          {/* ניהול משתמשים - רק לאדמין */}
          {user?.role === 'admin' && (
            <div 
              className="menu-item admin-item" 
              onClick={() => navigate('/admin/register')}
            >
              <h3>רישום סוכן חדש</h3>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};