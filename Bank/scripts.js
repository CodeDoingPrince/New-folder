// Revenue Chart
const revenueCtx = document.getElementById('revenueChart').getContext('2d');
new Chart(revenueCtx, {
  type: 'bar',
  data: {
    labels: ['Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
    datasets: [{
      label: 'Revenue ($)',
      data: [1200, 1500, 2000, 2500, 3000, 2400],
      backgroundColor: 'rgba(0, 255, 128, 0.5)',
      borderColor: 'rgba(0, 255, 128, 1)',
      borderWidth: 1,
    }]
  }
});

// Expenses Chart
const expensesCtx = document.getElementById('expensesChart').getContext('2d');
new Chart(expensesCtx, {
  type: 'doughnut',
  data: {
    labels: ['Food', 'Clothes', 'Other'],
    datasets: [{
      data: [950, 320, 480],
      backgroundColor: ['#ff6384', '#36a2eb', '#ffce56'],
    }]
  }
});
