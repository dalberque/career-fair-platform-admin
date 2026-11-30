
/* =========================================
   REGISTRATION ANALYTICS
========================================= */

let registrationChart = null;

const registrationData = {

    '7D': {
        labels: ['Mar 24', 'Mar 25', 'Mar 26', 'Mar 27',
                 'Mar 28', 'Mar 29', 'Mar 30'],

        undergraduate: [850, 1020, 1180, 1420, 1510, 1460, 1320],
        postgraduate: [620, 710, 780, 820, 800, 720, 630]
    },

    '30D': {
        labels: ['Feb 15', 'Feb 25', 'Mar 05',
                 'Mar 15', 'Mar 24', 'Mar 30'],

        undergraduate: [180, 330, 420, 820, 1420, 1320],
        postgraduate: [100, 210, 290, 480, 740, 620]
    },

    'ALL': {
        labels: ['Jan 01', 'Jan 15', 'Feb 01',
                 'Feb 15', 'Mar 01', 'Mar 15',
                 'Mar 30'],

        undergraduate: [120, 220, 350, 550, 900, 1420, 1320],
        postgraduate: [60, 110, 190, 300, 460, 740, 620]
    }

};


/* =========================================
   CREATE REGISTRATION CHART
========================================= */

function initializeRegistrationChart() {

    const canvas = document.getElementById('registrationChart');

    if (!canvas || typeof Chart === 'undefined') {
        console.error('Registration chart or Chart.js not found.');
        return;
    }

    // Prevent duplicate chart instances
    if (registrationChart) {
        registrationChart.destroy();
    }

    const ctx = canvas.getContext('2d');

    // Undergraduate gradient
    const blueGradient = ctx.createLinearGradient(0, 0, 0, 260);

    blueGradient.addColorStop(0, 'rgba(7, 84, 155, 0.30)');
    blueGradient.addColorStop(1, 'rgba(7, 84, 155, 0.01)');

    // Postgraduate gradient
    const greenGradient = ctx.createLinearGradient(0, 0, 0, 260);

    greenGradient.addColorStop(0, 'rgba(21, 128, 61, 0.25)');
    greenGradient.addColorStop(1, 'rgba(21, 128, 61, 0.01)');


    registrationChart = new Chart(ctx, {

        type: 'line',

        data: {

            labels: registrationData['30D'].labels,

            datasets: [

                {
                    label: 'Undergraduate',

                    data: registrationData['30D'].undergraduate,

                    borderColor: '#07549b',
                    backgroundColor: blueGradient,

                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,

                    pointRadius: 2.5,
                    pointHoverRadius: 5,

                    pointBackgroundColor: '#ffffff',
                    pointBorderColor: '#07549b',
                    pointBorderWidth: 1.5
                },

                {
                    label: 'Postgraduate / Alumni',

                    data: registrationData['30D'].postgraduate,

                    borderColor: '#15803d',
                    backgroundColor: greenGradient,

                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,

                    pointRadius: 2,
                    pointHoverRadius: 5,

                    pointBackgroundColor: '#15803d',
                    pointBorderColor: '#15803d',
                    pointBorderWidth: 1
                }

            ]

        },


        options: {

            responsive: true,
            maintainAspectRatio: false,

            interaction: {
                intersect: false,
                mode: 'index'
            },

            plugins: {

                legend: {
                    display: false
                },

                tooltip: {

                    backgroundColor: '#111827',

                    titleFont: {
                        size: 10
                    },

                    bodyFont: {
                        size: 10
                    },

                    padding: 10,
                    cornerRadius: 6,

                    displayColors: true

                }

            },


            scales: {

                x: {

                    grid: {
                        display: false
                    },

                    border: {
                        color: '#e5e7eb'
                    },

                    ticks: {

                        color: '#6b7280',
                        font: {
                            size: 9
                        },

                        maxRotation: 0

                    }

                },


                y: {

                    beginAtZero: true,

                    suggestedMax: 1500,

                    grid: {

                        color: '#edf0f4',
                        borderDash: [2, 3],
                        drawTicks: false

                    },

                    border: {
                        display: false
                    },

                    ticks: {

                        stepSize: 500,

                        color: '#9ca3af',

                        font: {
                            size: 9
                        },

                        padding: 8

                    }

                }

            }

        }

    });


    initializeChartFilters();

}


/* =========================================
   CHART PERIOD FILTERS
========================================= */

function initializeChartFilters() {

    const filterButtons = document.querySelectorAll(
        '[data-chart-period]'
    );

    filterButtons.forEach(button => {

        button.addEventListener('click', () => {

            const period = button.dataset.chartPeriod;

            const selectedData = registrationData[period];

            if (!selectedData || !registrationChart) return;

            // Update chart data
            registrationChart.data.labels = selectedData.labels;

            registrationChart.data.datasets[0].data =
                selectedData.undergraduate;

            registrationChart.data.datasets[1].data =
                selectedData.postgraduate;

            registrationChart.update();

            // Update active button
            filterButtons.forEach(filter => {

                filter.classList.remove(
                    'bg-white',
                    'font-semibold',
                    'text-blue-700',
                    'shadow-sm'
                );

                filter.classList.add('text-gray-600');

            });

            button.classList.add(
                'bg-white',
                'font-semibold',
                'text-blue-700',
                'shadow-sm'
            );

            button.classList.remove('text-gray-600');

        });

    });

}
