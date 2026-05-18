const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');
const currentDate = document.getElementById('currentDate');
const tickerText = document.getElementById('tickerText');

const tickerItems = [
  'Cập nhật: Giao thông nhiều khu vực thành phố thay đổi theo giờ cao điểm.',
  'Tin nhanh: Các chuyên gia dự báo nhu cầu du lịch nội địa tiếp tục tăng trong tháng này.',
  'Mới nhất: Doanh nghiệp đẩy mạnh số hoá quy trình bán hàng và chăm sóc khách hàng.',
  'Theo dõi: Nhiệt độ tại một số tỉnh miền Bắc có thể chuyển biến thất thường vào chiều tối.'
];

let tickerIndex = 0;

function formatDate() {
  const options = { weekday: 'long', year: 'numeric', month: '2-digit', day: '2-digit' };
  const date = new Date().toLocaleDateString('vi-VN', options);
  currentDate.textContent = date.replace(/^./, (char) => char.toUpperCase());
}

menuBtn.addEventListener('click', () => {
  mainNav.classList.toggle('is-open');
});

setInterval(() => {
  tickerIndex = (tickerIndex + 1) % tickerItems.length;
  tickerText.style.opacity = '0.25';

  window.setTimeout(() => {
    tickerText.textContent = tickerItems[tickerIndex];
    tickerText.style.opacity = '1';
  }, 180);
}, 4200);

formatDate();
tickerText.textContent = tickerItems[0];
