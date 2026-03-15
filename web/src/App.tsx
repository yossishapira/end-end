import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { LoginPage } from "./pages/LoginPage";
import { Dashboard } from "./pages/Dashboard";
import { RegisterPage } from "./pages/RegisterPage";
// 1. ייבוא הדפים החדשים (וודא שהשמות תואמים לקבצים שיצרת)
import { ReportPage } from "./pages/ReportPage";
import { ReportsListPage } from "./pages/ReportsListPage";
import { useAuthStore } from "./store/useAuthStore";

export default function App() {
  const user = useAuthStore((state) => state.user);

  return (
    <Router>
      <Routes>
        {/* דף הכניסה */}
        <Route 
          path="/auth/login" 
          element={user ? <Navigate to="/" /> : <LoginPage />} 
        />

        {/* דף הבית (הדשבורד) */}
        <Route 
          path="/" 
          element={user ? <Dashboard /> : <Navigate to="/auth/login" />} 
        />

        {/* 2. הוספת הנתיב לדף הדיווח החדש */}
        <Route 
          path="/report" 
          element={user ? <ReportPage /> : <Navigate to="/auth/login" />} 
        />

        {/* 3. הוספת הנתיב להיסטוריית הדיווחים */}
        <Route 
          path="/reports" 
          element={user ? <ReportsListPage /> : <Navigate to="/auth/login" />} 
        />

        {/* דף הרשמה - אדמין בלבד */}
        <Route 
          path="/admin/register" 
          element={
            user && user.role === "admin" 
              ? <RegisterPage /> 
              : <Navigate to="/" />
          } 
        />

        {/* אם הוקלדה כתובת לא קיימת - חזרה לבית */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}