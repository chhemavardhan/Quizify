// Small helper functions used in many pages

// 125 -> "2m 05s"
export const formatDuration = (totalSeconds = 0) => {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = Math.floor(totalSeconds % 60);
  return `${minutes}m ${String(seconds).padStart(2, '0')}s`;
};

// 125 -> "02:05" (used by the quiz timer)
export const formatClock = (totalSeconds = 0) => {
  const safe = Math.max(0, totalSeconds);
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

export const formatDate = (value) => {
  if (!value) return '';
  return new Date(value).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};

// Emoji and colour for each category (matches the server list)
export const CATEGORY_ICONS = {
  Programming: '💻',
  'Web Development': '🌐',
  Science: '🔬',
  Mathematics: '➕',
  'General Knowledge': '🌍',
  History: '🏛️',
  English: '📖'
};

export const getCategoryIcon = (name) => CATEGORY_ICONS[name] || '🎯';

export const DIFFICULTIES = ['easy', 'medium', 'hard'];

// Message shown for a given percentage
export const getScoreMessage = (percentage) => {
  if (percentage === 100) return 'Perfect score! You are a quiz champion!';
  if (percentage >= 80) return 'Excellent work! Keep it up!';
  if (percentage >= 60) return 'Good job! A little more practice and you will ace it.';
  if (percentage >= 40) return 'Not bad! Review the answers and try again.';
  return 'Keep learning! Every attempt makes you better.';
};
