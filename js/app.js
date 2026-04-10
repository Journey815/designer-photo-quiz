/* ========================================
   App — Init & Routing
   ======================================== */

const App = (() => {
  let quizData = [];

  async function init() {
    try {
      const res = await fetch('data/questions.json');
      quizData = await res.json();
    } catch {
      quizData = [];
    }
    route();
    window.addEventListener('hashchange', route);
  }

  function route() {
    const hash = location.hash || '#landing';

    if (hash === '#landing' || hash === '') {
      UI.renderLanding();
    } else if (hash === '#quiz') {
      UI.renderQuiz();
    } else if (hash === '#result') {
      const results = QuizEngine.calculateResults();
      UI.renderResult(results);
    }
  }

  function startQuiz() {
    QuizEngine.init(quizData);
    location.hash = '#quiz';
  }

  function selectOption(optionIndex) {
    const qi = QuizEngine.getCurrentIndex();
    QuizEngine.selectAnswer(qi, optionIndex);
    UI.renderQuiz();
  }

  function nextQuestion() {
    if (QuizEngine.isLastQuestion()) {
      location.hash = '#result';
      return;
    }
    QuizEngine.goNext();
    UI.renderQuiz();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function retry() {
    QuizEngine.init(quizData);
    location.hash = '#quiz';
    window.scrollTo({ top: 0 });
  }

  function share() {
    const results = QuizEngine.calculateResults();
    const text = QuizEngine.getShareText(results);

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        UI.showToast('결과가 클립보드에 복사되었어요!');
      });
    } else {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      UI.showToast('결과가 클립보드에 복사되었어요!');
    }
  }

  // Auto init
  document.addEventListener('DOMContentLoaded', init);

  return { startQuiz, selectOption, nextQuestion, retry, share };
})();
