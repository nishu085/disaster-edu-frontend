const KEY = 'disasterEduProgress';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveProgress(obj) {
  try {
    localStorage.setItem(KEY, JSON.stringify(obj));
  } catch {}
}
