const questions = [
  { text: "ルールや約束は守るべきだと思う", type: "CP" },
  { text: "責任感が強い方だ", type: "CP" },
  { text: "間違いはハッキリ指摘したい", type: "CP" },
  { text: "自分にも他人にも厳しくなりやすい", type: "CP" },

  { text: "困っている人を放っておけない", type: "NP" },
  { text: "人の相談に乗ることが多い", type: "NP" },
  { text: "優しいと言われることが多い", type: "NP" },
  { text: "安心感を与えるタイプだ", type: "NP" },

  { text: "感情よりも論理を重視する", type: "A" },
  { text: "冷静に分析するのが得意だ", type: "A" },
  { text: "問題解決が好きだ", type: "A" },
  { text: "計画的に行動したい", type: "A" },

  { text: "楽しいことが好き", type: "FC" },
  { text: "感情表現が豊かな方だ", type: "FC" },
  { text: "自由に行動したい", type: "FC" },
  { text: "ノリで動くことがある", type: "FC" },

  { text: "空気を読む方だ", type: "AC" },
  { text: "相手に合わせることが多い", type: "AC" },
  { text: "嫌われないよう気を使う", type: "AC" },
  { text: "自分より周囲を優先しがち", type: "AC" }
];

const baseResults = {
  CP: {
    title: "CP優勢タイプ",
    desc: "責任感・正義感・ルール意識が強く出やすいタイプです。"
  },
  NP: {
    title: "NP優勢タイプ",
    desc: "やさしさ・共感力・面倒見のよさが強く出やすいタイプです。"
  },
  A: {
    title: "A優勢タイプ",
    desc: "冷静さ・分析力・現実判断力が強く出やすいタイプです。"
  },
  FC: {
    title: "FC優勢タイプ",
    desc: "自由さ・表現力・好奇心が強く出やすいタイプです。"
  },
  AC: {
    title: "AC優勢タイプ",
    desc: "協調性・気づかい・適応力が強く出やすいタイプです。"
  }
};

const egogram25Types = {
  CP_HIGH: {
    name: "CP優位型",
    image: "image/CP_HIGH.png",
    desc: "責任感や正義感が強く、物事をきちんと進めたいタイプです。リーダーシップがありますが、厳しさが出すぎることもあります。",
    advice: "正しさだけでなく、相手の気持ちも一緒に見ると魅力が伝わりやすくなります。"
  },
  CP_LOW: {
    name: "CP低位型",
    image: "image/CP_LOW.png",
    desc: "のびのびしていて、他人を強く責めにくいタイプです。一方で、責任感や締切意識が弱く見られることがあります。",
    advice: "小さなルールや約束を守る意識を持つと、信頼感が上がります。"
  },
  NP_HIGH: {
    name: "NP優位型",
    image: "image/NP_HIGH.png",
    desc: "面倒見がよく、相手を支える力が高いタイプです。やさしさが魅力ですが、世話を焼きすぎることもあります。",
    advice: "相手を助ける前に、自分の余裕も確認しましょう。"
  },
  NP_LOW: {
    name: "NP低位型",
    image: "image/NP_LOW.png",
    desc: "感情に流されにくく、必要以上に干渉しないタイプです。一方で、冷たく見られやすいことがあります。",
    advice: "共感の一言を添えるだけで、人間関係がかなり柔らかくなります。"
  },
  A_HIGH: {
    name: "A優位型",
    image: "image/A_HIGH.png",
    desc: "冷静で論理的に考える力が高いタイプです。分析や判断が得意ですが、理屈っぽく見られることもあります。",
    advice: "結論だけでなく、気持ちも少し言葉にすると伝わりやすくなります。"
  },
  A_LOW: {
    name: "A低位型",
    image: "image/A_LOW.png",
    desc: "直感や感情で動きやすいタイプです。勢いがありますが、計画性や冷静な判断が不足しやすい面があります。",
    advice: "行動前に一度だけ『根拠はある？』と確認すると安定します。"
  },
  FC_HIGH: {
    name: "FC優位型",
    image: "image/FC_HIGH.png",
    desc: "自由で明るく、好奇心や表現力が高いタイプです。場を楽しくできますが、気分で動きすぎることもあります。",
    advice: "自由さに少しだけ計画性を足すと、魅力がさらに活きます。"
  },
  FC_LOW: {
    name: "FC低位型",
    image: "image/FC_LOW.png",
    desc: "落ち着いていて、感情を大きく出しすぎないタイプです。一方で、楽しむことや自己表現を抑えがちです。",
    advice: "小さな楽しみや好きなことを日常に入れてみましょう。"
  },
  AC_HIGH: {
    name: "AC優位型",
    image: "image/AC_HIGH.png",
    desc: "空気を読む力が高く、周囲に合わせるのが得意なタイプです。ただし、我慢や遠慮が多くなりやすいです。",
    advice: "相手に合わせるだけでなく、自分の希望も一言出してみましょう。"
  },
  AC_LOW: {
    name: "AC低位型",
    image: "image/AC_LOW.png",
    desc: "自分の意見を持ち、周囲に流されにくいタイプです。一方で、協調性が弱く見られることがあります。",
    advice: "自分の考えを伝える前に、相手の立場も確認すると関係が安定します。"
  },
  P_HIGH: {
    name: "P優位型",
    image: "image/P_HIGH.png",
    desc: "CPとNPが高く、責任感と面倒見のよさをあわせ持つタイプです。頼られやすい反面、抱え込みやすい傾向があります。",
    advice: "人を支える力が強いので、役割を背負いすぎないことが大切です。"
  },
  P_LOW: {
    name: "P低位型",
    image: "image/P_LOW.png",
    desc: "親的な厳しさや保護的な関わりが控えめなタイプです。自由で軽やかですが、責任や配慮が弱く見えることがあります。",
    advice: "必要な場面では、少しだけ責任を引き受ける姿勢を見せると信頼されます。"
  },
  C_HIGH: {
    name: "C優位型",
    image: "image/C_HIGH.png",
    desc: "FCとACが高く、感情や対人反応が豊かなタイプです。明るさと気づかいを持ちますが、感情の波が出やすいです。",
    advice: "楽しい気持ちと不安な気持ちを整理する時間を持つと安定します。"
  },
  C_LOW: {
    name: "C低位型",
    image: "image/C_LOW.png",
    desc: "子ども的な自由さや従順さが控えめで、落ち着いた印象のタイプです。一方で、感情表現が少なく見られることがあります。",
    advice: "嬉しい・楽しい・困ったなどの感情を少し言葉にすると親しみやすくなります。"
  },
  M: {
    name: "M型",
    image: "image/M.png",
    desc: "NPとFCが高く、やさしさと自由さが強いタイプです。人当たりがよく、明るい雰囲気を作れます。",
    advice: "楽しい空気を作る力があります。冷静に整理するAを少し意識するとさらに安定します。"
  },
  W: {
    name: "W型",
    image: "image/W.png",
    desc: "CP・A・ACが高く、責任感・冷静さ・気づかいが強いタイプです。真面目で頑張り屋ですが、内面に葛藤を抱えやすいです。",
    advice: "完璧にこなそうとしすぎず、楽しいことや休む時間を意識しましょう。"
  },
  N: {
    name: "N型",
    image: "image/N.png",
    desc: "右側に向かって高くなる傾向があり、協調性や適応力が強いタイプです。人に合わせる力があります。",
    advice: "相手に合わせるだけでなく、自分の本音も小さく出していきましょう。"
  },
  REVERSE_N: {
    name: "逆N型",
    image: "image/REVERSE_N.png",
    desc: "自分の基準や自由さが強く、主体的に動けるタイプです。行動力がありますが、周囲とぶつかることもあります。",
    advice: "自分の考えを大切にしつつ、相手の受け取り方も確認しましょう。"
  },
  U: {
    name: "U型",
    image: "image/U.png",
    desc: "CPとACが高く、責任感と気づかいの間で葛藤しやすいタイプです。真面目で我慢強い傾向があります。",
    advice: "自分を責めすぎず、負担を分ける意識を持つと楽になります。"
  },
  TRAPEZOID: {
    name: "台形型",
    image: "image/TRAPEZOID.png",
    desc: "中央付近が安定して高く、全体バランスが良いタイプです。状況に応じて柔軟に対応できます。",
    advice: "安定感があります。さらに自分の得意分野を伸ばすと個性が出やすくなります。"
  },
  FLAT_HIGH: {
    name: "平坦高型",
    image: "image/FLAT_HIGH.png",
    desc: "全体的に高く、エネルギー量が大きいタイプです。多方面に力を発揮できますが、疲れをためやすい面もあります。",
    advice: "何でも頑張れる分、休む時間も予定に入れましょう。"
  },
  FLAT_MIDDLE: {
    name: "平坦中型",
    image: "image/FLAT_MIDDLE.png",
    desc: "全体のバランスがよく、偏りが少ないタイプです。安定していますが、特徴が見えにくいこともあります。",
    advice: "自分が特に伸ばしたい要素を一つ決めると、強みがはっきりします。"
  },
  FLAT_LOW: {
    name: "平坦低型",
    image: "image/FLAT_LOW.png",
    desc: "全体的に控えめで、エネルギーを温存しやすいタイプです。落ち着いていますが、消極的に見られることがあります。",
    advice: "小さな行動目標を作ると、無理なく活力を出しやすくなります。"
  },
  V: {
    name: "V型",
    image: "image/V.png",
    desc: "Aが高く、NPとFCが低めになりやすいタイプです。冷静で現実的ですが、感情表現や柔らかさが不足しやすいです。",
    advice: "正しさや合理性に加えて、相手への共感を一言添えると印象が良くなります。"
  },
  REVERSE_V: {
    name: "逆V型",
    image: "image/REVERSE_V.png",
    desc: "Aが低く、周囲の要素が高めに出るタイプです。感情や対人反応が豊かですが、冷静な整理が苦手になりやすいです。",
    advice: "気持ちが動いたときほど、一度メモに整理してから行動すると安定します。"
  }
};

let currentQuestion = 0;

const scores = {
  CP: 0,
  NP: 0,
  A: 0,
  FC: 0,
  AC: 0
};

const startSection = document.getElementById("start");
const quizSection = document.getElementById("quiz");
const resultSection = document.getElementById("result");
const questionNumber = document.getElementById("questionNumber");
const questionText = document.getElementById("questionText");
const progressBar = document.getElementById("progressBar");

document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("restartBtn").addEventListener("click", restart);

document.querySelectorAll(".answer-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    answer(Number(btn.dataset.point));
  });
});

function startGame() {
  startSection.classList.add("hidden");
  quizSection.classList.remove("hidden");
  resultSection.classList.add("hidden");
  showQuestion();
}

function showQuestion() {
  const q = questions[currentQuestion];

  questionNumber.textContent = `Q${currentQuestion + 1} / ${questions.length}`;
  questionText.textContent = q.text;

  questionText.classList.remove("change");
  void questionText.offsetWidth;
  questionText.classList.add("change");

  const progress = (currentQuestion / questions.length) * 100;
  progressBar.style.width = `${progress}%`;
}

function answer(point) {
  const clickedButton = event.currentTarget;
  clickedButton.classList.add("selected");

  setTimeout(() => {
    clickedButton.classList.remove("selected");

    const q = questions[currentQuestion];
    scores[q.type] += point;
    currentQuestion++;

    if (currentQuestion < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  }, 220);
}

function showResult() {
  quizSection.classList.add("hidden");
  resultSection.classList.remove("hidden");

  const topType = getTopType();
  const baseResult = baseResults[topType];
  const pattern = analyzeEgogram25();

  document.getElementById("resultType").innerHTML = `
    ${baseResult.title}<br>
    <span style="font-size: 24px; color: #456b80;">
      ${pattern.name}
    </span>
  `;

  const resultImage = document.getElementById("resultImage");
  resultImage.src = pattern.image;
  resultImage.alt = pattern.name;

  document.getElementById("resultDescription").innerHTML = `
    <p>${baseResult.desc}</p>
    <hr style="border: none; border-top: 1px solid #cdefff; margin: 18px 0;">
    <p><strong>25タイプ分類：</strong>${pattern.name}</p>
    <p>${pattern.desc}</p>
    <p><strong>アドバイス：</strong>${pattern.advice}</p>
    <p style="font-size: 13px; color: #6b8ea4;">
      ※この診断はWebゲーム用の簡易診断です。医療・臨床的な診断ではありません。
    </p>
  `;

  drawScoreChart();
  resultSection.classList.add("show-result");
  createConfetti();
  setShareButton(pattern);

/* =========================
   X共有ボタン生成
========================= */

let shareBtn = document.getElementById("shareBtn");

if (!shareBtn) {
  shareBtn = document.createElement("a");
  shareBtn.id = "shareBtn";
  shareBtn.className = "share-btn";
  shareBtn.target = "_blank";
  shareBtn.innerText = "Xで結果を共有する";

  document.querySelector(".result").appendChild(shareBtn);
}

const shareText =
`エゴグラム診断結果は「${pattern.name}」でした！✨

${pattern.desc}

あなたも診断してみよう！`;

const shareUrl =
"https://www.field-up.work/egogram/";

const hashtags =
"エゴグラム診断,心理テスト,性格診断";

shareBtn.href =
`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}&hashtags=${hashtags}`;

















}

function getTopType() {
  return Object.keys(scores).reduce((a, b) =>
    scores[a] > scores[b] ? a : b
  );
}

function analyzeEgogram25() {
  const cp = scores.CP;
  const np = scores.NP;
  const a = scores.A;
  const fc = scores.FC;
  const ac = scores.AC;

  const values = [cp, np, a, fc, ac];
  const max = Math.max(...values);
  const min = Math.min(...values);
  const avg = values.reduce((sum, value) => sum + value, 0) / values.length;
  const range = max - min;

  const HIGH = 12;
  const LOW = 5;

  const cpHigh = cp >= HIGH;
  const npHigh = np >= HIGH;
  const fcHigh = fc >= HIGH;
  const acHigh = ac >= HIGH;

  const cpLow = cp <= LOW;
  const npLow = np <= LOW;
  const fcLow = fc <= LOW;
  const acLow = ac <= LOW;

  if (range <= 2) {
    if (avg >= 12) return egogram25Types.FLAT_HIGH;
    if (avg <= 5) return egogram25Types.FLAT_LOW;
    return egogram25Types.FLAT_MIDDLE;
  }

  if (cp >= np + 2 && a >= np + 2 && ac >= fc + 2 && a >= fc + 2) {
    return egogram25Types.W;
  }

  if (np >= cp && np >= a + 2 && fc >= a + 2 && fc >= ac) {
    return egogram25Types.M;
  }

  if (a >= cp && a >= np + 2 && a >= fc + 2 && a >= ac) {
    return egogram25Types.V;
  }

  if (a <= cp - 2 && a <= np - 2 && a <= fc - 2 && a <= ac - 2) {
    return egogram25Types.REVERSE_V;
  }

  if (cp <= np && np <= a && a <= fc && fc <= ac) {
    return egogram25Types.N;
  }

  if (cp >= np && np >= a && a >= fc && fc >= ac) {
    return egogram25Types.REVERSE_N;
  }

  if (cp >= np + 2 && ac >= fc + 2 && a <= cp && a <= ac) {
    return egogram25Types.U;
  }

  if (np >= cp && a >= cp && fc >= ac && a >= ac && range <= 7) {
    return egogram25Types.TRAPEZOID;
  }

  if (cpHigh && npHigh && !fcHigh && !acHigh) {
    return egogram25Types.P_HIGH;
  }

  if (cpLow && npLow) {
    return egogram25Types.P_LOW;
  }

  if (fcHigh && acHigh && !cpHigh && !npHigh) {
    return egogram25Types.C_HIGH;
  }

  if (fcLow && acLow) {
    return egogram25Types.C_LOW;
  }

  if (cp === max) return egogram25Types.CP_HIGH;
  if (np === max) return egogram25Types.NP_HIGH;
  if (a === max) return egogram25Types.A_HIGH;
  if (fc === max) return egogram25Types.FC_HIGH;
  if (ac === max) return egogram25Types.AC_HIGH;

  if (cp === min) return egogram25Types.CP_LOW;
  if (np === min) return egogram25Types.NP_LOW;
  if (a === min) return egogram25Types.A_LOW;
  if (fc === min) return egogram25Types.FC_LOW;
  if (ac === min) return egogram25Types.AC_LOW;

  return egogram25Types.FLAT_MIDDLE;
}

function drawScoreChart() {
  const canvas = document.getElementById("scoreChart");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  const labels = ["CP", "NP", "A", "FC", "AC"];
  const values = [scores.CP, scores.NP, scores.A, scores.FC, scores.AC];

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const padding = 50;
  const graphWidth = canvas.width - padding * 2;
  const graphHeight = canvas.height - padding * 2;
  const maxScore = 16;

  for (let i = 0; i <= 4; i++) {
    const y = padding + (graphHeight / 4) * i;
    const value = maxScore - i * 4;

    ctx.beginPath();
    ctx.moveTo(padding, y);
    ctx.lineTo(canvas.width - padding, y);
    ctx.strokeStyle = "#d8f1fb";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = "#6b8ea4";
    ctx.font = "14px Yu Gothic";
    ctx.textAlign = "left";
    ctx.fillText(value, 18, y + 5);
  }

  const points = values.map((value, index) => {
    const x = padding + (graphWidth / (labels.length - 1)) * index;
    const y = padding + graphHeight - (value / maxScore) * graphHeight;
    return { x, y, value };
  });

  ctx.beginPath();

  points.forEach((point, index) => {
    if (index === 0) {
      ctx.moveTo(point.x, point.y);
    } else {
      ctx.lineTo(point.x, point.y);
    }
  });

  ctx.strokeStyle = "#1595d0";
  ctx.lineWidth = 4;
  ctx.stroke();

  points.forEach((point, index) => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 7, 0, Math.PI * 2);
    ctx.fillStyle = "#27bdf0";
    ctx.fill();

    ctx.fillStyle = "#123f5a";
    ctx.font = "bold 14px Yu Gothic";
    ctx.textAlign = "center";
    ctx.fillText(`${point.value}点`, point.x, point.y - 14);

    ctx.font = "bold 16px Yu Gothic";
    ctx.fillText(labels[index], point.x, canvas.height - 18);
  });
}

function restart() {
  currentQuestion = 0;

  scores.CP = 0;
  scores.NP = 0;
  scores.A = 0;
  scores.FC = 0;
  scores.AC = 0;

  resultSection.classList.add("hidden");
  startSection.classList.remove("hidden");

  const canvas = document.getElementById("scoreChart");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

function createConfetti() {
  const colors = ["#27bdf0", "#ffd966", "#ff9edb", "#8ee6ff", "#ffffff"];

  for (let i = 0; i < 36; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti";
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDelay = Math.random() * 0.5 + "s";
    confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 2400);
  }
}

/* =========================
   背景アニメーション
========================= */
function createFloatingEffect() {
  const element = document.createElement("div");

  const types = ["blue", "white", "star", "ring"];
  const type = types[Math.floor(Math.random() * types.length)];

  element.classList.add("bg-float", type);

  const size = Math.random() * 34 + 14;

  if (type !== "star") {
    element.style.width = `${size}px`;
    element.style.height = `${size}px`;
  }

  element.style.left = `${Math.random() * 100}vw`;
  element.style.bottom = `-50px`;

  element.style.setProperty(
    "--drift",
    `${Math.random() * 120 - 60}px`
  );

  const duration = Math.random() * 6 + 8;
  element.style.animationDuration = `${duration}s`;

  document.body.appendChild(element);

  setTimeout(() => {
    element.remove();
  }, duration * 1000);
}

setInterval(() => {
  if (document.hidden) return;

  createFloatingEffect();

  if (Math.random() > 0.55) {
    setTimeout(createFloatingEffect, 250);
  }
}, 700);

// アニメーション用
const resultImage = document.getElementById("resultImage");

resultImage.addEventListener("click", () => {

  resultImage.classList.remove("bounce");

  void resultImage.offsetWidth;

  resultImage.classList.add("bounce");
});

resultImage.addEventListener("touchstart", () => {

  resultImage.classList.remove("bounce");

  void resultImage.offsetWidth;

  resultImage.classList.add("bounce");
});


function setShareButton(pattern) {
  const shareBtn = document.getElementById("shareBtn");

  const pageUrl = location.origin + location.pathname;

  const text =
`エゴグラム診断の結果は「${pattern.name}」でした！✨

${pattern.desc}

あなたも診断してみてね！`;

  const hashtags = "エゴグラム診断,心理テスト,性格診断";

  const shareUrl =
    "https://twitter.com/intent/tweet" +
    `?text=${encodeURIComponent(text)}` +
    `&url=${encodeURIComponent(pageUrl)}` +
    `&hashtags=${encodeURIComponent(hashtags)}`;

  shareBtn.href = shareUrl;
}