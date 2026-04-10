/* ========================================
   UI — DOM Rendering
   ======================================== */

const UI = (() => {
  const app = () => document.getElementById('app');
  const markers = ['\u2460', '\u2461', '\u2462', '\u2463']; // ①②③④

  const difficultyLabels = {
    beginner: '초급',
    intermediate: '중급',
    advanced: '고급'
  };

  function renderLanding() {
    app().innerHTML = `
      <div class="landing">
        <div class="landing__hero">
          <div class="landing__emoji">\uD83D\uDCF7</div>
          <h1 class="landing__title">Photo Level Check</h1>
          <p class="landing__subtitle">디자이너를 위한 사진 수준 측정 퀴즈</p>
          <button class="landing__cta" onclick="App.startQuiz()">
            퀴즈 시작하기 <span>\u2192</span>
          </button>
        </div>
        <div class="landing__features">
          <div class="landing__feature">
            <span class="landing__feature-icon">\u2713</span>
            <span>14문항 \xB7 3분 소요</span>
          </div>
          <div class="landing__feature">
            <span class="landing__feature-icon">\u2713</span>
            <span>이메일 불필요</span>
          </div>
          <div class="landing__feature">
            <span class="landing__feature-icon">\u2713</span>
            <span>즉시 결과 확인</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderQuiz() {
    const index = QuizEngine.getCurrentIndex();
    const q = QuizEngine.getQuestion(index);
    const total = QuizEngine.getTotalQuestions();
    const selected = QuizEngine.getAnswer(index);
    const progress = ((index + 1) / total) * 100;
    const isLast = QuizEngine.isLastQuestion();

    app().innerHTML = `
      <div class="progress-bar">
        <div class="progress-bar__inner">
          <div class="progress-bar__track">
            <div class="progress-bar__fill" style="width: ${progress}%"></div>
          </div>
          <div class="progress-bar__label">${index + 1}/${total}</div>
        </div>
      </div>
      <div class="quiz">
        <div class="quiz__card">
          <div>
            <span class="quiz__category">${q.categoryLabel}</span>
            <span class="quiz__difficulty quiz__difficulty--${q.difficulty}">${difficultyLabels[q.difficulty]}</span>
          </div>
          <p class="quiz__question">Q${index + 1}. ${q.question}</p>
          <div class="quiz__options">
            ${q.options.map((opt, i) => `
              <div class="quiz__option ${selected === i ? 'quiz__option--selected' : ''}"
                   onclick="App.selectOption(${i})">
                <div class="quiz__option-marker">${markers[i]}</div>
                <div class="quiz__option-text">${opt}</div>
              </div>
            `).join('')}
          </div>
          <div class="quiz__nav">
            <button class="quiz__nav-btn quiz__nav-btn--next"
                    ${selected === null ? 'disabled' : ''}
                    onclick="App.nextQuestion()">
              ${isLast ? '결과 보기' : '다음'} <span>\u2192</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderResult(results) {
    const recommendation = QuizEngine.getRecommendation(results.tech.level, results.aesthetic.level);
    const wrongHTML = results.wrongAnswers.length > 0
      ? `
        <div class="result__wrong-answers">
          <h3 class="result__wrong-title">\uD83D\uDCCB \uC624\uB2F5 \uD574\uC124 (${results.wrongAnswers.length}\uBB38\uD56D)</h3>
          ${results.wrongAnswers.map(w => `
            <div class="result__wrong-item">
              <div class="result__wrong-question">Q${w.index + 1}. ${w.question}</div>
              <div class="result__wrong-your-answer">\u2717 \uB0B4 \uB2F5\uBCC0: ${w.yourAnswer}</div>
              <div class="result__wrong-correct">\u2713 \uC815\uB2F5: ${w.correctAnswer}</div>
              <div class="result__wrong-explanation">${w.explanation}</div>
            </div>
          `).join('')}
        </div>
      `
      : '';

    app().innerHTML = `
      <div class="result">
        <div class="result__hero">
          <div class="result__level-emoji">${results.overallLevel.emoji}</div>
          <div class="result__level-label">종합 레벨</div>
          <div class="result__level">${results.overallLevel.label}</div>
          <div class="result__score">
            ${results.totalCorrect}<span class="result__score-total"> / ${results.total}</span>
          </div>
          <div class="result__percentage">${results.percentage}% 정답률</div>
        </div>

        <div class="result__categories">
          <div class="result__category-card">
            <div class="result__category-label">카메라 조작 / 기술</div>
            <div class="result__category-level">${results.tech.level.emoji} ${results.tech.level.label}</div>
            <div class="result__category-score">${results.tech.correct} / ${results.tech.total}</div>
          </div>
          <div class="result__category-card">
            <div class="result__category-label">구도 / 미학</div>
            <div class="result__category-level">${results.aesthetic.level.emoji} ${results.aesthetic.level.label}</div>
            <div class="result__category-score">${results.aesthetic.correct} / ${results.aesthetic.total}</div>
          </div>
        </div>

        <div class="result__recommendation">
          <div class="result__recommendation-title">\uD83D\uDCA1 맞춤 학습 추천</div>
          <p class="result__recommendation-text">${recommendation}</p>
        </div>

        ${wrongHTML}

        <div class="result__actions">
          <button class="result__btn result__btn--retry" onclick="App.retry()">
            다시 도전
          </button>
          <button class="result__btn result__btn--share" onclick="App.share()">
            결과 공유
          </button>
        </div>
      </div>
    `;
  }

  function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('toast--visible');
    setTimeout(() => toast.classList.remove('toast--visible'), 2500);
  }

  return { renderLanding, renderQuiz, renderResult, showToast };
})();
