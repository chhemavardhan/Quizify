import { POINTS_PER_CORRECT_ANSWER, PERFECT_SCORE_BONUS } from '../config/constants.js';

/**
 * Grades a quiz attempt on the server so scores can never be faked by the browser.
 * quiz     - the full quiz document (with correct answers)
 * answers  - array of { questionId, selected } sent by the user
 * Returns the score, percentage, points and a review snapshot.
 */
const gradeQuiz = (quiz, answers = []) => {
  const answerMap = new Map();
  if (Array.isArray(answers)) {
    answers.forEach((a) => {
      if (a && a.questionId !== undefined) answerMap.set(String(a.questionId), Number(a.selected));
    });
  }

  let score = 0;
  const review = quiz.questions.map((q) => {
    const chosen = answerMap.has(String(q._id)) ? answerMap.get(String(q._id)) : -1;
    const selected = Number.isInteger(chosen) && chosen >= 0 && chosen < q.options.length ? chosen : -1;
    const isCorrect = selected === q.correctIndex;
    if (isCorrect) score += 1;

    return {
      question: q.text,
      options: q.options,
      selected,
      correctIndex: q.correctIndex,
      explanation: q.explanation || '',
      isCorrect
    };
  });

  const totalQuestions = quiz.questions.length;
  const percentage = totalQuestions ? Math.round((score / totalQuestions) * 100) : 0;
  let points = score * POINTS_PER_CORRECT_ANSWER;
  if (totalQuestions > 0 && score === totalQuestions) points += PERFECT_SCORE_BONUS;

  return { score, totalQuestions, percentage, points, review };
};

export default gradeQuiz;
