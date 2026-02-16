// ===== 設定 =====
const TOTAL_POEMS = 100;

// ===== 要素取得 =====
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resumeBtn = document.getElementById("resumeBtn");

const remainEl = document.getElementById("remain");

const noRepeatChk = document.getElementById("noRepeat");
const autoNextChk = document.getElementById("autoNext");
const prepTimeSelect = document.getElementById("prepTime");

// ===== 音声 =====
const audio = new Audio();
let deck = [];
let currentIndex = 0;
let started = false;

// ===== 初期化 =====
function initDeck() {
  deck = [];
  for (let i = 1; i <= TOTAL_POEMS; i++) {
    deck.push(String(i).padStart(3, "0") + ".mp3");
  }
  shuffle(deck);
  currentIndex = 0;
  updateRemain();
}

// ===== シャッフル =====
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

// ===== 表示更新 =====
function updateRemain() {
  remainEl.textContent = deck.length - currentIndex;
}

// ===== 無音待ち =====
function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// ===== 再生 =====
async function playNext() {
  if (currentIndex >= deck.length) {
    alert("すべて読み終わりました");
    nextBtn.disabled = true;
    return;
  }

  audio.src = `audio/${deck[currentIndex]}`;
  await audio.play();
  currentIndex++;
  updateRemain();
}

// ===== 開始 =====
startBtn.onclick = async () => {
  if (!started) {
    initDeck();
    started = true;
  }

  startBtn.disabled = true;
  nextBtn.disabled = false;
  pauseBtn.disabled = false;

  const prepSec = Number(prepTimeSelect.value);
  if (prepSec > 0) {
    await wait(prepSec * 1000);
  }

  playNext();
};

// ===== 次 =====
nextBtn.onclick = () => {
  if (!noRepeatChk.checked) {
    // 重複OKならランダム
    const rand = Math.floor(Math.random() * TOTAL_POEMS) + 1;
    audio.src = `audio/${String(rand).padStart(3, "0")}.mp3`;
    audio.play();
  } else {
    playNext();
  }
};

// ===== 一時停止 =====
pauseBtn.onclick = () => {
  audio.pause();
  pauseBtn.disabled = true;
  resumeBtn.disabled = false;
};

// ===== 再開 =====
resumeBtn.onclick = () => {
  audio.play();
  pauseBtn.disabled = false;
  resumeBtn.disabled = true;
};

// ===== 自動次曲 =====
audio.onended = () => {
  if (autoNextChk.checked && noRepeatChk.checked) {
    playNext();
  }
};
