/* ========================================
   UI — Grandeclip Style Rendering
   ======================================== */

const UI = (() => {
  const app = () => document.getElementById('app');
  const markers = ['01', '02', '03', '04'];

  const difficultyLabels = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced'
  };

  function siteHeader() {
    return `
      <header class="site-header">
        <div class="site-header__inner">
          <div class="site-header__brand">photo level check</div>
          <div class="site-header__meta">for designers</div>
        </div>
      </header>
    `;
  }

  function siteFooter() {
    return `
      <footer class="site-footer">
        <div class="site-footer__inner">
          \xA9 photo level check \xB7 designed for designers
        </div>
      </footer>
    `;
  }

  function renderLanding() {
    app().innerHTML = `
      ${siteHeader()}
      <div class="landing container">
        <div class="landing__eyebrow">Photo Level Check</div>
        <h1 class="landing__title">디자이너를 위한<br>사진 수준 측정 퀴즈.</h1>
        <p class="landing__subtitle">
          제품 촬영, 브랜딩 촬영, 포트폴리오.<br>
          20문항으로 내 사진 실력을 진단하고<br>
          맞춤 학습 방향을 받아보세요.
        </p>
        <div class="landing__divider"></div>
        <div class="landing__features">
          <div class="landing__feature">
            <span class="landing__feature-num">01</span>
            <span class="landing__feature-text">20문항 · 약 5분 소요</span>
          </div>
          <div class="landing__feature">
            <span class="landing__feature-num">02</span>
            <span class="landing__feature-text">이메일/로그인 불필요</span>
          </div>
          <div class="landing__feature">
            <span class="landing__feature-num">03</span>
            <span class="landing__feature-text">즉시 결과 + 맞춤 학습 추천</span>
          </div>
        </div>
        <button class="landing__cta" onclick="App.startQuiz()">
          <span>퀴즈 시작하기</span>
          <span class="landing__cta-arrow">\u2192</span>
        </button>
      </div>
      ${siteFooter()}
    `;
  }

  function renderQuiz() {
    const index = QuizEngine.getCurrentIndex();
    const q = QuizEngine.getQuestion(index);
    const total = QuizEngine.getTotalQuestions();
    const selected = QuizEngine.getAnswer(index);
    const progress = ((index + 1) / total) * 100;
    const isLast = QuizEngine.isLastQuestion();
    const qNum = String(index + 1).padStart(2, '0');
    const qTotal = String(total).padStart(2, '0');

    app().innerHTML = `
      ${siteHeader()}
      <div class="progress-bar">
        <div class="progress-bar__track">
          <div class="progress-bar__fill" style="width: ${progress}%"></div>
        </div>
        <div class="progress-bar__label">
          <span>Question ${qNum} / ${qTotal}</span>
          <span>${Math.round(progress)}%</span>
        </div>
      </div>
      <div class="quiz container">
        <div class="quiz__meta">
          <span>${q.categoryLabel}</span>
          <span class="quiz__meta-dot"></span>
          <span>${difficultyLabels[q.difficulty]}</span>
        </div>
        <h2 class="quiz__question">${q.question}</h2>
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
          <button class="quiz__nav-btn"
                  ${selected === null ? 'disabled' : ''}
                  onclick="App.nextQuestion()">
            <span>${isLast ? '결과 보기' : '다음 질문'}</span>
            <span class="quiz__nav-btn-arrow">\u2192</span>
          </button>
        </div>
      </div>
    `;
  }

  function renderResult(results) {
    const recommendation = QuizEngine.getRecommendation(results.tech.level, results.aesthetic.level);
    const wrongHTML = results.wrongAnswers.length > 0
      ? `
        <div class="result__wrong-answers">
          <div class="result__section-title">오답 해설 (${results.wrongAnswers.length}문항)</div>
          ${results.wrongAnswers.map(w => {
            const qNum = String(w.index + 1).padStart(2, '0');
            return `
              <div class="result__wrong-item">
                <div class="result__wrong-question-label">Q${qNum}</div>
                <div class="result__wrong-question">${w.question}</div>
                <div class="result__wrong-answer-row">
                  <div class="result__wrong-answer-label">YOUR</div>
                  <div class="result__wrong-answer-text">${w.yourAnswer}</div>
                </div>
                <div class="result__wrong-answer-row">
                  <div class="result__wrong-answer-label">ANS</div>
                  <div class="result__wrong-answer-text result__wrong-answer-text--correct">${w.correctAnswer}</div>
                </div>
                <div class="result__wrong-explanation">${w.explanation}</div>
              </div>
            `;
          }).join('')}
        </div>
      `
      : '';

    app().innerHTML = `
      ${siteHeader()}
      <div class="result container">
        <div class="result__eyebrow">Your Result</div>
        <div class="result__level">${results.overallLevel.label}</div>
        <div class="result__score">${results.totalCorrect} / ${results.total} \xB7 ${results.percentage}%</div>

        <div class="result__divider"></div>

        <div class="result__section-title">영역별 레벨</div>
        <div class="result__categories">
          <div class="result__category-card">
            <div class="result__category-label">Technical</div>
            <div class="result__category-level">${results.tech.level.label}</div>
            <div class="result__category-score">${results.tech.correct} / ${results.tech.total} 정답</div>
          </div>
          <div class="result__category-card">
            <div class="result__category-label">Aesthetic</div>
            <div class="result__category-level">${results.aesthetic.level.label}</div>
            <div class="result__category-score">${results.aesthetic.correct} / ${results.aesthetic.total} 정답</div>
          </div>
        </div>

        <div class="result__recommendation">
          <div class="result__section-title">맞춤 학습 추천</div>
          <p class="result__recommendation-text">${recommendation}</p>
        </div>

        ${wrongHTML}

        <div class="result__actions">
          <button class="result__btn result__btn--retry" onclick="App.retry()">
            <span>다시 도전</span>
            <span>\u2192</span>
          </button>
          <button class="result__btn result__btn--share" onclick="App.share()">
            <span>결과 공유</span>
          </button>
        </div>
      </div>
      ${siteFooter()}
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
