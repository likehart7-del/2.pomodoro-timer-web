// localStorage에 타이머 시간(분)을 저장할 때 쓰는 키
const STORAGE_KEY = "pomodoroMinutes";
const MIN_MINUTES = 1;
const MAX_MINUTES = 60;
const DEFAULT_MINUTES = 25;

const minutesInput = document.querySelector("#timer-minutes");
const doneButton = document.querySelector(".btn-done");

// 저장된 시간을 불러옴 (없거나 잘못된 값이면 기본값)
function loadMinutes() {
  const saved = Number(localStorage.getItem(STORAGE_KEY));
  if (Number.isInteger(saved) && saved >= MIN_MINUTES && saved <= MAX_MINUTES) {
    return saved;
  }
  return DEFAULT_MINUTES;
}

// 입력칸이 비어 있으면 설정 완료 버튼을 비활성화
function updateButtonState() {
  doneButton.disabled = minutesInput.value.trim() === "";
}

// 설정 완료: 범위 검사 후 저장하고 메인 페이지로 이동
function saveSetting() {
  const minutes = Number(minutesInput.value);

  if (!Number.isInteger(minutes) || minutes < MIN_MINUTES || minutes > MAX_MINUTES) {
    alert(`타이머 시간은 ${MIN_MINUTES}분 이상 ${MAX_MINUTES}분 이하의 정수로 입력해 주세요.`);
    minutesInput.focus();
    return;
  }

  localStorage.setItem(STORAGE_KEY, String(minutes));
  location.href = "index.html";
}

// onclick / oninput 방식으로 이벤트 핸들러 설정
minutesInput.oninput = updateButtonState;
doneButton.onclick = saveSetting;

// 페이지를 열 때 현재 저장된 시간을 입력칸에 표시
minutesInput.value = loadMinutes();
updateButtonState();
