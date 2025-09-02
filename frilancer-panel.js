
// تغییر تب‌ها
const tabs = document.querySelectorAll('.sidebar .menu ul li');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    contents.forEach(c => c.classList.remove('active'));
    document.getElementById(tab.dataset.tab).classList.add('active');
  });
});

// نمودار درآمد
const ctx = document.getElementById('incomeChart').getContext('2d');
const incomeChart = new Chart(ctx, {
  type: 'line',
  data: {
    labels: ['فروردین','اردیبهشت','خرداد','تیر','مرداد','شهریور'],
    datasets: [{
      label: 'درآمد ماهانه (تومان)',
      data: [1000000, 2500000, 4000000, 6000000, 8000000, 12000000],
      backgroundColor: 'rgba(52, 152, 219, 0.2)',
      borderColor: 'rgba(41, 128, 185, 1)',
      borderWidth: 2,
      fill: true,
      tension: 0.3
    }]
  },
  options: {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true } }
  }
});
