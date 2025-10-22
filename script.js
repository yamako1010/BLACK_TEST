const screens = {
  start: document.getElementById("start-screen"),
  question: document.getElementById("question-screen"),
  result: document.getElementById("result-screen"),
};

const elements = {
  startButton: document.getElementById("start-button"),
  questionText: document.getElementById("question-text"),
  optionsContainer: document.getElementById("options-container"),
  questionCount: document.getElementById("question-count"),
  timerValue: document.getElementById("timer-value"),
  resultCard: document.getElementById("result-card"),
  resultIcon: document.getElementById("result-icon"),
  blackJobTitle: document.getElementById("black-job-title"),
  blackJobDescription: document.getElementById("black-job-description"),
  praiseText: document.getElementById("praise-text"),
  whiteJobText: document.getElementById("white-job-text"),
  restartButton: document.getElementById("restart-button"),
};

const QUESTION_TIME_LIMIT = 30;

const questions = [
  {
    text: "職場のプロジェクトチームで、あなたは普段どんな役割に近い？",
    options: [
      { text: "場の空気を読みつつ周囲を巻き込む", job: "詐欺師" },
      { text: "課題の本質を見抜き静かに解決する", job: "ハッカー" },
      { text: "人の情報を整理して最適な人へつなぐ", job: "情報屋" },
      { text: "大胆なアイデアで全体を驚かせる", job: "怪盗" },
    ],
  },
  {
    text: "締め切りが迫ったとき、あなたのリアクションはどれに近い？",
    options: [
      { text: "冷静に集中力を研ぎ澄ます", job: "暗殺者" },
      { text: "裏方から仕掛けを整えて形勢逆転", job: "黒幕" },
      { text: "仲間の士気を上げて乗り切る", job: "闇アイドル" },
      { text: "巧みな言葉と交渉で突破する", job: "詐欺師" },
    ],
  },
  {
    text: "情報を集めるとき、あなたがよく取るスタイルは？",
    options: [
      { text: "ネットワークを駆使して裏側まで解析", job: "ハッカー" },
      { text: "人脈を活用して一次情報を確保", job: "情報屋" },
      { text: "現場に飛び込み肌で感じ取る", job: "怪盗" },
      { text: "全体を俯瞰して目立たず把握する", job: "黒幕" },
    ],
  },
  {
    text: "プレゼンなど自分をアピールする場面で、あなたはどう振る舞う？",
    options: [
      { text: "ステージに立って堂々と魅せる", job: "闇アイドル" },
      { text: "キメるべき瞬間にすべてを集中", job: "暗殺者" },
      { text: "ストーリー仕立てで共感を得る", job: "詐欺師" },
      { text: "完璧な準備と布石で勝負する", job: "黒幕" },
    ],
  },
  {
    text: "友人から褒められるあなたのスキルはどれが近い？",
    options: [
      { text: "仕組みを理解し改造・改善する", job: "ハッカー" },
      { text: "大量の情報を整理し要点を伝える", job: "情報屋" },
      { text: "危険な状況でも正確に遂行する", job: "暗殺者" },
      { text: "大胆な挑戦でムーブメントを起こす", job: "怪盗" },
    ],
  },
  {
    text: "同僚や友達からよく言われるあなたの印象は？",
    options: [
      { text: "話術が巧みで人を引き込む", job: "詐欺師" },
      { text: "細部まで気づく観察眼がある", job: "ハッカー" },
      { text: "頼ると安心できる情報通", job: "情報屋" },
      { text: "カリスマ性で場を沸かせる", job: "闇アイドル" },
    ],
  },
  {
    text: "あなたが理想とする働き方に最も近いものを選んでください。",
    options: [
      { text: "誰にも邪魔されず集中できる環境", job: "暗殺者" },
      { text: "全体を操るプロデューサー役", job: "黒幕" },
      { text: "専門性を活かした分析・提案", job: "情報屋" },
      { text: "自由に動いて結果を持ち帰る", job: "怪盗" },
    ],
  },
];

const diagnosisMap = {
  詐欺師: {
    description:
      "言葉と演出で相手の心を操るダークなカリスマ。状況に合わせた柔軟な戦術で誰もがつい引き込まれてしまいます。",
    praise:
      "人の感情を瞬時に読み取り、信頼を得るコーチング力が高い。空気をつくる天才です。",
    whiteJobs: ["営業", "マーケター", "カウンセラー"],
  },
  ハッカー: {
    description:
      "見えない領域も解析する孤高の頭脳。鋭い洞察力でシステムの穴を見つけ、最短で突破していきます。",
    praise:
      "課題の構造を理解するスピードが抜群。深い集中力で難題もロジックで解決します。",
    whiteJobs: ["エンジニア", "セキュリティ担当", "研究者"],
  },
  情報屋: {
    description:
      "無数の情報網を駆使し、隠された真実をすくい上げる影の参謀。必要な人に必要な情報を届けます。",
    praise:
      "俯瞰視点とコミュニケーション力が高く、チームの要として信頼される存在です。",
    whiteJobs: ["ジャーナリスト", "コンサルタント", "秘書"],
  },
  怪盗: {
    description:
      "大胆不敵な発想と行動力で常識を覆すトリックスター。狙った獲物は必ず華やかに奪い去ります。",
    praise:
      "チャレンジ精神とプロデュース力が豊富。人をワクワクさせる仕掛け人です。",
    whiteJobs: ["起業家", "企画クリエイター"],
  },
  暗殺者: {
    description:
      "一点突破の集中力で狙った目標を確実に仕留めるプロフェッショナル。静寂の中で光る精密さが武器です。",
    praise:
      "冷静さと安定感で周囲を安心させる存在。極限でもパフォーマンスを落としません。",
    whiteJobs: ["外科医", "消防士", "危機管理専門職"],
  },
  黒幕: {
    description:
      "表舞台の裏側で全体を操るマエストロ。先を読み戦略を練り、最適な布石を打ち続けます。",
    praise:
      "戦略思考とチームマネジメント力が高く、組織を導く存在として頼られます。",
    whiteJobs: ["経営者", "プロデューサー", "リーダー"],
  },
  闇アイドル: {
    description:
      "光と影を自在に操る魅惑のカリスマパフォーマー。場の空気を一瞬で自分色に染め上げます。",
    praise:
      "人前で輝く自己表現力と共感力を兼ね備え、チームを鼓舞するムードメーカーです。",
    whiteJobs: ["芸能人", "インフルエンサー", "MC"],
  },
};

const iconColors = {
  詐欺師: ["#0b0a14", "#d32f2f"],
  ハッカー: ["#021019", "#26a69a"],
  情報屋: ["#0f0a1b", "#5c6bc0"],
  怪盗: ["#16061c", "#ff7043"],
  暗殺者: ["#060b12", "#90caf9"],
  黒幕: ["#09040f", "#ab47bc"],
  闇アイドル: ["#120213", "#f06292"],
};

const state = {
  currentQuestionIndex: 0,
  scores: {},
  timerId: null,
  timeLeft: QUESTION_TIME_LIMIT,
};

function clearTimer() {
  if (state.timerId !== null) {
    window.clearInterval(state.timerId);
    state.timerId = null;
  }
}

function showScreen(target) {
  Object.values(screens).forEach((screenElement) => {
    screenElement.classList.add("hidden");
  });
  const nextScreen = screens[target];
  if (nextScreen) {
    nextScreen.classList.remove("hidden");
  }
}

function resetState() {
  clearTimer();
  state.currentQuestionIndex = 0;
  state.scores = {};
  state.timeLeft = QUESTION_TIME_LIMIT;
  if (elements.timerValue) {
    elements.timerValue.textContent = QUESTION_TIME_LIMIT;
  }
}

function generateIcon(job) {
  const colors = iconColors[job] || ["#0a0a0a", "#ffffff"];
  const label = job.charAt(0);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect fill="${colors[0]}" width="100" height="100"/><circle cx="50" cy="50" r="36" fill="${colors[1]}"/><text x="50" y="60" font-size="40" text-anchor="middle" fill="#ffffff" font-family="Montserrat, Arial, sans-serif">${label}</text></svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function updateQuestionUI() {
  const { currentQuestionIndex } = state;
  const questionData = questions[currentQuestionIndex];
  elements.questionText.textContent = questionData.text;
  elements.questionCount.textContent = `${currentQuestionIndex + 1} / ${questions.length}`;
  elements.optionsContainer.innerHTML = "";

  questionData.options.forEach((option) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option-button";
    button.textContent = option.text;
    button.addEventListener("click", () => handleAnswer(option.job));
    elements.optionsContainer.appendChild(button);
  });

  startTimer();
}

function handleAnswer(job) {
  clearTimer();
  if (job) {
    state.scores[job] = (state.scores[job] || 0) + 1;
  }
  state.currentQuestionIndex += 1;

  if (state.currentQuestionIndex >= questions.length) {
    showResult();
    return;
  }

  updateQuestionUI();
}

function resolveBlackJob() {
  const entries = Object.entries(state.scores);
  if (entries.length === 0) {
    return "詐欺師";
  }

  entries.sort((a, b) => b[1] - a[1]);
  const topScore = entries[0][1];
  const topJobs = entries.filter((entry) => entry[1] === topScore).map((entry) => entry[0]);

  if (topJobs.length === 1) {
    return topJobs[0];
  }

  // Tie-breaker: deterministic fallback to defined order.
  const preferredOrder = Object.keys(diagnosisMap);
  const preferredMatch = preferredOrder.find((job) => topJobs.includes(job));
  return preferredMatch || topJobs[0];
}

function showResult() {
  clearTimer();
  const blackJob = resolveBlackJob();
  const result = diagnosisMap[blackJob];
  const whiteJobs = result.whiteJobs.join(" / ");

  elements.blackJobTitle.textContent = blackJob;
  elements.blackJobDescription.textContent = result.description;
  elements.praiseText.textContent = result.praise;
  elements.whiteJobText.textContent = whiteJobs;
  elements.resultIcon.src = generateIcon(blackJob);

  elements.resultCard.classList.remove("revealed");
  // Force reflow to restart animation.
  void elements.resultCard.offsetWidth;
  elements.resultCard.classList.add("revealed");

  showScreen("result");
}

function startQuestions() {
  resetState();
  updateQuestionUI();
  showScreen("question");
}

elements.startButton.addEventListener("click", () => {
  startQuestions();
});

elements.restartButton.addEventListener("click", () => {
  resetState();
  showScreen("start");
});

resetState();
showScreen("start");

function startTimer() {
  clearTimer();
  state.timeLeft = QUESTION_TIME_LIMIT;
  if (elements.timerValue) {
    elements.timerValue.textContent = state.timeLeft;
  }

  state.timerId = window.setInterval(() => {
    state.timeLeft -= 1;
    if (elements.timerValue) {
      elements.timerValue.textContent = Math.max(state.timeLeft, 0);
    }

    if (state.timeLeft <= 0) {
      clearTimer();
      handleTimeout();
    }
  }, 1000);
}

function handleTimeout() {
  state.currentQuestionIndex += 1;

  if (state.currentQuestionIndex >= questions.length) {
    showResult();
    return;
  }

  updateQuestionUI();
}
