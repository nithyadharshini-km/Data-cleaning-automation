// Global settings for Chart.js to match the premium dark theme
Chart.defaults.color = '#8a94a6';
Chart.defaults.font.family = "'Inter', sans-serif";

// Helper function to create gradient
function createGradient(ctx, colorStart, colorEnd) {
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, colorStart);
    gradient.addColorStop(1, colorEnd);
    return gradient;
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Mini Charts for Metric Cards
    const miniChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { enabled: false } },
        scales: { x: { display: false }, y: { display: false } },
        elements: { point: { radius: 0 }, line: { tension: 0.4 } }
    };

    const ctx1 = document.getElementById('miniChart1').getContext('2d');
    new Chart(ctx1, {
        type: 'line',
        data: {
            labels: ['1', '2', '3', '4', '5', '6', '7'],
            datasets: [{
                data: [65, 59, 80, 81, 56, 85, 90],
                borderColor: '#00b894',
                borderWidth: 2,
                fill: false
            }]
        },
        options: miniChartOptions
    });

    const ctx2 = document.getElementById('miniChart2').getContext('2d');
    new Chart(ctx2, {
        type: 'line',
        data: {
            labels: ['1', '2', '3', '4', '5', '6', '7'],
            datasets: [{
                data: [45, 42, 38, 40, 35, 42, 42.8],
                borderColor: '#d63031',
                borderWidth: 2,
                fill: false
            }]
        },
        options: miniChartOptions
    });

    const ctx3 = document.getElementById('miniChart3').getContext('2d');
    new Chart(ctx3, {
        type: 'line',
        data: {
            labels: ['1', '2', '3', '4', '5', '6', '7'],
            datasets: [{
                data: [180, 190, 200, 195, 210, 215, 222],
                borderColor: '#00b894',
                borderWidth: 2,
                fill: false
            }]
        },
        options: miniChartOptions
    });

    // 2. Main Traffic Sources Chart
    const ctxTraffic = document.getElementById('trafficChart').getContext('2d');
    const gradientDirect = createGradient(ctxTraffic, 'rgba(108, 92, 231, 0.5)', 'rgba(108, 92, 231, 0.0)');
    const gradientOrganic = createGradient(ctxTraffic, 'rgba(0, 206, 201, 0.5)', 'rgba(0, 206, 201, 0.0)');

    new Chart(ctxTraffic, {
        type: 'line',
        data: {
            labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
            datasets: [
                {
                    label: 'Direct Traffic',
                    data: [1200, 1900, 1500, 2200, 1800, 2800, 2400],
                    borderColor: '#6c5ce7',
                    backgroundColor: gradientDirect,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Organic Search',
                    data: [800, 1100, 900, 1400, 1200, 1600, 1500],
                    borderColor: '#00cec9',
                    backgroundColor: gradientOrganic,
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            interaction: {
                mode: 'index',
                intersect: false,
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        usePointStyle: true,
                        boxWidth: 8
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(21, 24, 33, 0.9)',
                    titleColor: '#e0e6ed',
                    bodyColor: '#e0e6ed',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    padding: 12
                }
            },
            scales: {
                x: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
                    beginAtZero: true
                }
            }
        }
    });

    // 3. Device Breakdown Donut Chart
    const ctxDevice = document.getElementById('deviceChart').getContext('2d');
    new Chart(ctxDevice, {
        type: 'doughnut',
        data: {
            labels: ['Desktop', 'Mobile', 'Tablet'],
            datasets: [{
                data: [55, 35, 10],
                backgroundColor: [
                    '#6c5ce7',
                    '#00cec9',
                    '#fdcb6e'
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        usePointStyle: true,
                        boxWidth: 8,
                        padding: 20
                    }
                }
            }
        }
    });

    // 4. Populate Data Table
    const tableData = [
        { source: 'Google', color: '#00cec9', visitors: '12,450', bounceRate: '35.2%', conversion: '4.5%' },
        { source: 'Direct', color: '#6c5ce7', visitors: '8,210', bounceRate: '48.1%', conversion: '2.8%' },
        { source: 'Twitter', color: '#0984e3', visitors: '1,540', bounceRate: '65.4%', conversion: '1.2%' },
        { source: 'LinkedIn', color: '#00b894', visitors: '1,200', bounceRate: '42.3%', conversion: '3.1%' },
        { source: 'Facebook', color: '#3b5998', visitors: '980', bounceRate: '58.7%', conversion: '0.9%' }
    ];

    const tableBody = document.getElementById('tableBody');
    tableData.forEach(row => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>
                <div class="source-cell">
                    <div class="source-icon" style="background-color: ${row.color}"></div>
                    ${row.source}
                </div>
            </td>
            <td><strong>${row.visitors}</strong></td>
            <td>${row.bounceRate}</td>
            <td style="color: var(--success);">${row.conversion}</td>
        `;
        tableBody.appendChild(tr);
    });
});
