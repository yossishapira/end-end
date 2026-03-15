import Report from '../models/Report.js';

// פונקציה לדיווח בודד (Form)
export async function createSingleReport(data) {
    const report = new Report({
        userId: data.userId,
        category: data.category,
        urgency: data.urgency,
        message: data.message,
        sourceType: 'form'
    });
    return await report.save();
}

// פונקציה לייבוא מאסיבי (CSV)
export async function createReportsFromCsv(userId, dataRows) {
    const normalized = dataRows.map((row) => {
        const [category, urgency, message] = row.split(',');
        return {
            userId,
            category: String(category || 'general').toLowerCase().trim(),
            urgency: String(urgency || 'medium').toLowerCase().trim(),
            message: String(message || '').trim(),
            sourceType: 'csv'
        };
    }).filter(r => r.message !== '');

    return await Report.insertMany(normalized);
}