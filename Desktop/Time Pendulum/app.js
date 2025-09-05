const hourEl = document.getElementById('hour');
const minuteEl = document.getElementById('minute');
const secondEl = document.getElementById('second');
const face = document.getElementById('face');

// strelkalarni yangilash
function updateHands(now) {
  const s = now.getSeconds() + now.getMilliseconds() / 1000;
  const m = now.getMinutes() + s / 60;
  const h = (now.getHours() % 12) + m / 60;

  const hourAngle = h * 30;    // 360 / 12
  const minuteAngle = m * 6;   // 360 / 60
  const secondAngle = s * 6;

  hourEl.style.transform = `translate(-50%, -100%) rotate(${hourAngle}deg)`;
  minuteEl.style.transform = `translate(-50%, -100%) rotate(${minuteAngle}deg)`;
  secondEl.style.transform = `translate(-50%, -100%) rotate(${secondAngle}deg)`;
}

// loop ishlatish
function loop() {
  updateHands(new Date());
  requestAnimationFrame(loop);
}
loop();

// sahifa yuklanganda va qaytib kelganda yangilash
window.addEventListener('load', () => updateHands(new Date()));
window.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') updateHands(new Date());
});

// 📌 Soat raqamlarini qo‘shish (1–12)
function createNumbers() {
  for (let n = 1; n <= 12; n++) {
    const number = document.createElement('div');
    number.className = 'number';
    number.textContent = n;

    const angle = (n - 3) * 30; // 12 tepada bo‘lishi uchun offset
    const radius = 65; // markazdan masofa
    const x = Math.cos(angle * Math.PI / 180) * radius;
    const y = Math.sin(angle * Math.PI / 180) * radius;

    number.style.position = 'absolute';
    number.style.left = `calc(50% + ${x}px)`;
    number.style.top = `calc(50% + ${y}px)`;
    number.style.transform = 'translate(-50%, -50%)';
    number.style.fontSize = '16px';
    number.style.fontWeight = 'bold';

    face.appendChild(number);
  }
}
createNumbers();
