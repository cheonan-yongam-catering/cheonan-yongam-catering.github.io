// 매장 정보는 이 파일에서 수정하세요.
const STORE_PHONE = '070-7543-7696'; // 공개 매장 정보 기준, 배포 전 실제 번호 재확인 권장
const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
menuButton?.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.textContent = opened ? '×' : '☰';
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  if (menuButton) menuButton.textContent = '☰';
}));
const phoneDigits = STORE_PHONE.replace(/[^0-9+]/g, '');
const phoneText = document.querySelector('.phone-placeholder');
const callButton = document.querySelector('#call-button');
if (phoneDigits && phoneDigits !== '0410000000') {
  phoneText.textContent = STORE_PHONE;
  callButton.href = `tel:${phoneDigits}`;
} else {
  callButton.addEventListener('click', event => {
    event.preventDefault();
    alert('script.js에서 실제 매장 전화번호를 먼저 입력해 주세요.');
  });
}
