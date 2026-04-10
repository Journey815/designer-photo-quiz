/* ========================================
   Quiz Engine — State & Scoring
   ======================================== */

const QuizEngine = (() => {
  let questions = [];
  let answers = {}; // { questionIndex: selectedOptionIndex }
  let currentIndex = 0;
  let bestScore = parseInt(localStorage.getItem('photoQuiz_bestScore') || '0', 10);

  function init(data) {
    questions = data;
    answers = {};
    currentIndex = 0;
  }

  function getQuestion(index) {
    return questions[index] || null;
  }

  function getTotalQuestions() {
    return questions.length;
  }

  function getCurrentIndex() {
    return currentIndex;
  }

  function setCurrentIndex(i) {
    if (i >= 0 && i < questions.length) {
      currentIndex = i;
    }
  }

  function selectAnswer(questionIndex, optionIndex) {
    answers[questionIndex] = optionIndex;
  }

  function getAnswer(questionIndex) {
    return answers[questionIndex] !== undefined ? answers[questionIndex] : null;
  }

  function goNext() {
    if (currentIndex < questions.length - 1) {
      currentIndex++;
      return true;
    }
    return false;
  }

  function isLastQuestion() {
    return currentIndex === questions.length - 1;
  }

  function calculateResults() {
    let totalCorrect = 0;
    let techCorrect = 0;
    let techTotal = 0;
    let aestheticCorrect = 0;
    let aestheticTotal = 0;
    const wrongAnswers = [];

    questions.forEach((q, i) => {
      const userAnswer = answers[i];
      const isCorrect = userAnswer === q.correctIndex;

      if (q.category === 'technical') {
        techTotal++;
        if (isCorrect) techCorrect++;
      } else {
        aestheticTotal++;
        if (isCorrect) aestheticCorrect++;
      }

      if (isCorrect) {
        totalCorrect++;
      } else {
        wrongAnswers.push({
          index: i,
          question: q.question,
          yourAnswer: userAnswer !== null && userAnswer !== undefined ? q.options[userAnswer] : '미응답',
          correctAnswer: q.options[q.correctIndex],
          explanation: q.explanation
        });
      }
    });

    const total = questions.length;
    const percentage = Math.round((totalCorrect / total) * 100);

    const techLevel = getLevel(techCorrect, techTotal);
    const aestheticLevel = getLevel(aestheticCorrect, aestheticTotal);
    const overallLevel = getOverallLevel(percentage);

    // Save best score
    if (totalCorrect > bestScore) {
      bestScore = totalCorrect;
      localStorage.setItem('photoQuiz_bestScore', String(bestScore));
    }

    return {
      totalCorrect,
      total,
      percentage,
      tech: { correct: techCorrect, total: techTotal, level: techLevel },
      aesthetic: { correct: aestheticCorrect, total: aestheticTotal, level: aestheticLevel },
      overallLevel,
      wrongAnswers,
      bestScore
    };
  }

  function getLevel(correct, total) {
    const pct = correct / total;
    if (pct >= 0.71) return { label: '고급', emoji: '\uD83C\uDFDE\uFE0F' };
    if (pct >= 0.41) return { label: '중급', emoji: '\uD83D\uDCF8' };
    return { label: '초급', emoji: '\uD83D\uDCF7' };
  }

  function getOverallLevel(percentage) {
    if (percentage >= 71) return { label: '고급', emoji: '\uD83C\uDFDE\uFE0F' };
    if (percentage >= 41) return { label: '중급', emoji: '\uD83D\uDCF8' };
    return { label: '초급', emoji: '\uD83D\uDCF7' };
  }

  function getRecommendation(techLevel, aestheticLevel) {
    const t = techLevel.label;
    const a = aestheticLevel.label;

    if (t === '초급' && a === '고급') {
      return '구도 감각은 뛰어나요! 카메라 수동 설정(M모드)에 익숙해지면 머릿속 그림을 그대로 사진으로 옮길 수 있게 돼요. 노출 삼각형(조리개·셔터스피드·ISO)부터 시작해 보세요.';
    }
    if (t === '고급' && a === '초급') {
      return '카메라를 다루는 능력은 충분해요! 빛의 방향과 구도 원칙을 좀 더 의식적으로 적용하면 기술과 감각이 함께 빛나는 결과물이 나올 거예요.';
    }
    if (t === '초급' && a === '초급') {
      return '지금은 기초 단계예요. 스마트폰 카메라부터 조리개·셔터스피드를 직접 조절하는 연습을 해보는 걸 추천해요. 일상 속 제품을 직접 찍어보는 것만으로도 빠르게 감이 생겨요.';
    }
    if (t === '중급' && a === '중급') {
      return '전반적으로 탄탄한 기반을 갖추고 계세요. 실제 촬영 현장 경험이나 레퍼런스 분석 루틴을 쌓으면 고급 단계로 빠르게 올라갈 수 있어요.';
    }
    if (t === '고급' && a === '고급') {
      return '기술과 감각 모두 뛰어나세요! 조명 세팅과 후보정 워크플로우를 브랜딩 방향과 연결하면 한층 더 일관된 비주얼을 만들 수 있어요.';
    }
    // Mixed levels
    if (t === '중급' && a === '고급') {
      return '미학적 감각이 훌륭해요! 카메라 기술을 조금 더 연마하면 의도한 구도를 기술적으로 완벽하게 구현할 수 있게 돼요.';
    }
    if (t === '고급' && a === '중급') {
      return '기술적 실력이 탄탄해요! 다양한 사진 작품을 분석하고 구도 연습을 더하면 완성도가 한 단계 올라갈 거예요.';
    }
    if (t === '초급' && a === '중급') {
      return '구도에 대한 감각이 있으시네요! 카메라 기본기(노출, 초점, 화이트밸런스)를 익히면 감각을 사진으로 더 잘 표현할 수 있어요.';
    }
    if (t === '중급' && a === '초급') {
      return '카메라 조작에 어느 정도 익숙하시네요! 삼분법, 리딩라인 같은 기본 구도부터 의식적으로 적용해보면 사진의 완성도가 확 달라질 거예요.';
    }
    return '꾸준히 촬영하고 다양한 레퍼런스를 분석하면 빠르게 성장할 수 있어요!';
  }

  function getShareText(results) {
    return `📷 Photo Level Check 결과\n\n종합: ${results.overallLevel.emoji} ${results.overallLevel.label} (${results.totalCorrect}/${results.total}, ${results.percentage}%)\n기술: ${results.tech.level.emoji} ${results.tech.level.label} (${results.tech.correct}/${results.tech.total})\n미학: ${results.aesthetic.level.emoji} ${results.aesthetic.level.label} (${results.aesthetic.correct}/${results.aesthetic.total})\n\n디자이너를 위한 사진 퀴즈, 나도 도전!`;
  }

  return {
    init,
    getQuestion,
    getTotalQuestions,
    getCurrentIndex,
    setCurrentIndex,
    selectAnswer,
    getAnswer,
    goNext,
    isLastQuestion,
    calculateResults,
    getRecommendation,
    getShareText
  };
})();
