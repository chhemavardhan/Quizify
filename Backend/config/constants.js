// Quiz categories shown on the website. The "name" is saved in the database.
export const CATEGORIES = [
  { name: 'Programming', icon: '💻', description: 'Languages, logic and computer science basics' },
  { name: 'Web Development', icon: '🌐', description: 'HTML, CSS, JavaScript, React and Node' },
  { name: 'Science', icon: '🔬', description: 'Physics, chemistry, biology and space' },
  { name: 'Mathematics', icon: '➕', description: 'Numbers, algebra, geometry and puzzles' },
  { name: 'General Knowledge', icon: '🌍', description: 'Fun facts about the world around us' },
  { name: 'History', icon: '🏛️', description: 'Events, people and civilizations' },
  { name: 'English', icon: '📖', description: 'Grammar, vocabulary and language skills' }
];

export const CATEGORY_NAMES = CATEGORIES.map((c) => c.name);
export const DIFFICULTIES = ['easy', 'medium', 'hard'];
export const POINTS_PER_CORRECT_ANSWER = 10;
export const PERFECT_SCORE_BONUS = 20;
