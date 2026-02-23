import React from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

function CalorieChart({ macros }) {
    const data = {
        labels: ['Carbs', 'Protein', 'Fat'],
        datasets: [
            {
                data: [macros.carbs, macros.protein, macros.fat],
                backgroundColor: [
                    '#4caf50', // Green
                    '#2e7d32', // Dark Green
                    '#81c784'  // Light Green
                ],
                hoverBackgroundColor: [
                    '#43a047',
                    '#1b5e20',
                    '#66bb6a'
                ],
                borderWidth: 0,
                hoverOffset: 4
            }
        ]
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    font: {
                        family: "'Inter', sans-serif"
                    },
                    usePointStyle: true,
                    padding: 20
                }
            },
            tooltip: {
                callbacks: {
                    label: function (context) {
                        return ` ${context.label}: ${context.raw}g`;
                    }
                }
            }
        },
        cutout: '70%'
    };

    return (
        <div className="modern-card">
            <h4 className="text-center mb-4 text-primary-dark">Macro Distribution</h4>
            <div style={{ height: '220px' }}>
                <Doughnut data={data} options={options} />
            </div>
        </div>
    );
}

export default CalorieChart;
