import { sampleReports } from './sampleReports';

const STORAGE_KEY = 'floodwatch_reports';

export function getReports() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    console.warn('Could not read reports from localStorage');
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sampleReports));
  return [...sampleReports];
}

export function saveReports(reports) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
}

export function addReport(report) {
  const reports = getReports();
  const updated = [report, ...reports];
  saveReports(updated);
  return updated;
}

export function getReportById(id) {
  return getReports().find((r) => r.id === id);
}

export function updateReportStatus(id, status) {
  const reports = getReports();
  const updated = reports.map((r) => (r.id === id ? { ...r, status } : r));
  saveReports(updated);
  return updated;
}

export function generateReportId() {
  const n = Math.floor(100 + Math.random() * 900);
  return `FW-BLR-${Date.now().toString().slice(-4)}${n}`;
}
