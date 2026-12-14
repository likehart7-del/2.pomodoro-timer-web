// 설정 페이지에서 저장한 타이머 시간(분)을 불러옴
// 저장된 값이 없거나 범위(1~60분)를 벗어나면 기본값 25분 사용
const STORAGE_KEY = "pomodoroMinutes";
const DEFAULT_MINUTES = 25;

function loadMinutes() {
  const saved = Number(localStorage.getItem(STORAGE_KEY));
  if (Number.isInteger(saved) && saved >= 1 && saved <= 60) {
    return saved;
  }
  return DEFAULT_MINUTES;
}

// 집중 시간 (초)
const FOCUS_TIME = loadMinutes() * 60;

let remainingSeconds = FOCUS_TIME;
let timerId = null;

const timerDisplay = document.querySelector(".timer-display");
const startButton = document.querySelector(".btn-start");
const pauseButton = document.querySelector(".btn-pause");
const resetButton = document.querySelector(".btn-reset");
const settingsButton = document.querySelector(".btn-settings");

// 초를 "MM:SS" 형식으로 바꿔서 화면에 표시
function render() {
  const minutes = String(Math.floor(remainingSeconds / 60)).padStart(2, "0");
  const seconds = String(remainingSeconds % 60).padStart(2, "0");
  timerDisplay.textContent = `${minutes}:${seconds}`;
}

// 1초마다 호출되어 남은 시간을 줄임
function tick() {
  remainingSeconds--;
  render();

  if (remainingSeconds <= 0) {
    stopTimer();
    alert("집중 시간이 끝났습니다!");
  }
}

// 시작: 이미 실행 중이거나 시간이 0이면 무시
function startTimer() {
  if (timerId !== null || remainingSeconds <= 0) return;
  timerId = setInterval(tick, 1000);
}

// 정지: 남은 시간은 그대로 두고 멈춤
function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

// 초기화: 멈추고 처음 시간으로 되돌림
function resetTimer() {
  stopTimer();
  remainingSeconds = FOCUS_TIME;
  render();
}

// onclick 방식으로 이벤트 핸들러 설정
startButton.onclick = startTimer;
pauseButton.onclick = stopTimer;
resetButton.onclick = resetTimer;

// 설정 버튼: 설정 페이지로 이동
settingsButton.onclick = function () {
  location.href = "setting.html";
};

render();

// 현재 시간을 "HH:MM:SS" 형식으로 1초마다 표시
const currentTimeDisplay = document.querySelector(".current-time");

function renderCurrentTime() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, "0");
  const minutes = String(now.getMinutes()).padStart(2, "0");
  const seconds = String(now.getSeconds()).padStart(2, "0");
  currentTimeDisplay.textContent = `${hours}:${minutes}:${seconds}`;
}

renderCurrentTime();
setInterval(renderCurrentTime, 1000);
