const BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

/**
 * פונקציית העזר המרכזית לביצוע בקשות HTTP
 */
export async function request<T>(path: string, options: any = {}): Promise<T> {
  const url = `${BASE}${path}`;
  
  // יצירת העתק של ה-Headers כדי שנוכל לשנות אותם
  const headers: Record<string, string> = { ...options.headers };

  // אם יש טוקן ב-options, נוסיף אותו ל-Header
  if (options.token) {
    headers['Authorization'] = `Bearer ${options.token}`;
  }

  // טיפול ב-Body: אם זה לא FormData, נהפוך ל-JSON
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(options.body);
  }

  const res = await fetch(url, {
    ...options,
    headers
  });

  // ניסיון לקרוא את התשובה כ-JSON
  const data = await res.json().catch(() => ({}));

  if (!res.ok) {
    throw new Error(data.error || res.statusText || 'Something went wrong');
  }

  return data as T;
}

// --- פונקציות ה-API של המערכת ---

// התחברות
export const login = (agentCode: string, password: string) =>
  request<any>('/auth/login', {
    method: 'POST',
    body: { agentCode, password }
  });

// יצירת דיווח בודד (FormData עבור תמונה)
export const createReport = (formData: FormData, token: string) =>
  request<any>('/reports', {
    method: 'POST',
    body: formData,
    token
  });

/**
 * העלאת CSV - הפונקציה שהייתה חסרה/שונתה
 * שים לב: שיניתי את השם ל-uploadReportsCSV כדי שיתאים ל-ReportPage.tsx
 */
export const uploadReportsCSV = (formData: FormData, token: string) =>
  request<any>('/reports/upload-csv', { 
    method: 'POST', 
    body: formData, 
    token 
  });

// קבלת רשימת דיווחים (לאדמין)
export const getReports = (token: string, filters: any = {}) => {
  const query = new URLSearchParams(filters).toString();
  return request<any>(`/reports?${query}`, {
    method: 'GET',
    token
  });
};

// רישום משתמש חדש (לאדמין)
export const register = (userData: any, token: string) =>
  request<any>('/admin/register', {
    method: 'POST',
    body: userData,
    token
  });

// קבלת רשימת משתמשים (לאדמין)
export const getUsers = (token: string) => 
  request<any>('/admin/users', { 
    method: 'GET', 
    token 
  });