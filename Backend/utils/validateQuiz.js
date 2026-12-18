import { CATEGORY_NAMES, DIFFICULTIES } from '../config/constants.js';

/**
 * Checks and cleans the quiz data sent by the admin form.
 * Returns { error } when something is wrong, otherwise { data } with clean values.
 */
const validateQuiz = (body = {}) => {
  const title = String(body.title || '').trim();
  const description = String(body.description || '').trim();
  const category = String(body.category || '').trim();
  const difficulty = String(body.difficulty || 'easy').trim();
  const timeLimit = Number(body.timeLimit);

  if (title.length < 3) return { error: 'Title must be at least 3 characters' };
  if (title.length > 100) return { error: 'Title cannot be longer than 100 characters' };
  if (!CATEGORY_NAMES.includes(category)) return { error: 'Please choose a valid category' };
  if (!DIFFICULTIES.includes(difficulty)) return { error: 'Please choose a valid difficulty' };
  if (!Number.isFinite(timeLimit) || timeLimit < 1 || timeLimit > 180) {
    return { error: 'Time limit must be between 1 and 180 minutes' };
  }
  if (!Array.isArray(body.questions) || body.questions.length === 0) {
    return { error: 'Add at least one question' };
  }

  const questions = [];
  for (let i = 0; i < body.questions.length; i += 1) {
    const q = body.questions[i] || {};
    const text = String(q.text || '').trim();
    const options = Array.isArray(q.options) ? q.options.map((o) => String(o || '').trim()) : [];
    const correctIndex = Number(q.correctIndex);
    const label = `Question ${i + 1}`;

    if (!text) return { error: `${label}: question text is required` };
    if (options.length < 2 || options.length > 6) return { error: `${label}: add between 2 and 6 options` };
    if (options.some((o) => !o)) return { error: `${label}: options cannot be empty` };
    if (!Number.isInteger(correctIndex) || correctIndex < 0 || correctIndex >= options.length) {
      return { error: `${label}: select the correct answer` };
    }

    const item = { text, options, correctIndex, explanation: String(q.explanation || '').trim() };
    if (q._id) item._id = q._id; // keep ids of existing questions when editing
    questions.push(item);
  }

  return {
    data: {
      title,
      description,
      category,
      difficulty,
      timeLimit,
      questions,
      isPublished: body.isPublished === undefined ? true : Boolean(body.isPublished)
    }
  };
};

export default validateQuiz;
