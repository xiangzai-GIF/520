(function () {
  const STORAGE_KEY = 'life-value-test-answers-v1';
  const OPTIONS = ['A', 'B', 'C', 'D'];

  function readAnswers() {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return value && typeof value === 'object' ? value : {};
    } catch (_) {
      return {};
    }
  }

  function writeAnswers(answers) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
  }

  function setAnswer(question, choice) {
    const key = String(question);
    if (!/^[1-6]$/.test(key) || !OPTIONS.includes(choice)) return;
    const answers = readAnswers();
    answers[key] = choice;
    writeAnswers(answers);
  }

  function getAnswer(question) {
    return readAnswers()[String(question)] || '';
  }

  function getScores() {
    const scores = { A: 0, B: 0, C: 0, D: 0 };
    Object.values(readAnswers()).forEach((choice) => {
      if (OPTIONS.includes(choice)) scores[choice] += 1;
    });
    return scores;
  }

  function resolveResult() {
    const scores = getScores();
    const max = Math.max(...OPTIONS.map((choice) => scores[choice]));
    if (scores.A === max && scores.B === max && scores.C < max && scores.D < max) {
      return { code: 'AB', name: '人生升级教练', scores };
    }
    if (scores.C === max && scores.D === max && scores.A < max && scores.B < max) {
      return { code: 'CD', name: '人生快乐补给站', scores };
    }
    const code = OPTIONS.find((choice) => scores[choice] === max) || 'C';
    const names = {
      A: '人生启动器',
      B: '人生导航仪',
      C: '人生避风港',
      D: '人生探索家'
    };
    return { code, name: names[code], scores };
  }

  function reset() {
    localStorage.removeItem(STORAGE_KEY);
  }

  window.TestScore = { setAnswer, getAnswer, getScores, resolveResult, reset };
})();
