/* ============================================
   CHART.JS CONFIGURATION & UTILITIES
   Personal Finance App - Analytics
   ============================================ */

/**
 * Default Chart.js options
 */
const chartDefaults = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
        legend: {
            position: 'bottom',
            labels: {
                padding: 15,
                font: {
                    size: 12,
                    weight: 'bold'
                },
                usePointStyle: true,
                pointStyle: 'circle'
            }
        },
        tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            padding: 12,
            titleFont: {
                size: 12,
                weight: 'bold'
            },
            bodyFont: {
                size: 11
            },
            borderColor: '#9B88E8',
            borderWidth: 1,
            displayColors: true,
            callbacks: {
                label: function(context) {
                    return formatTooltipValue(context);
                }
            }
        }
    },
    animation: {
        duration: 750,
        easing: 'easeInOutQuart'
    }
};

/**
 * Color palette for charts
 */
const chartColors = {
    primary: '#9B88E8',
    secondary: '#E8D5F2',
    success: '#90EE90',
    danger: '#FFB3BA',
    warning: '#FFD700',
    info: '#87CEEB',
    light: 'rgba(155, 136, 232, 0.1)',
    dark: '#2D2D3D'
};

/**
 * Format tooltip values
 * @param {Object} context - Tooltip context
 * @returns {string} Formatted value
 */
function formatTooltipValue(context) {
    const label = context.dataset.label || '';
    const value = context.parsed.y || context.parsed;
    
    if (typeof value === 'number') {
        return `${label}: Rp ${value.toLocaleString('id-ID')}`;
    }
    return `${label}: ${value}`;
}

/**
 * Get line chart configuration
 * @param {Array} labels - Chart labels
 * @param {Array} data - Chart data
 * @param {string} label - Dataset label
 * @returns {Object} Chart configuration
 */
function getLineChartConfig(labels, data, label = 'Data') {
    return {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: label,
                data: data,
                borderColor: chartColors.primary,
                backgroundColor: chartColors.light,
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 5,
                pointBackgroundColor: chartColors.primary,
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointHoverRadius: 7,
                pointHoverBackgroundColor: chartColors.primary,
                segment: {
                    borderDash: ctx => ctx.p0DataIndex === ctx.p1DataIndex - 1 ? [] : [5, 5]
                }
            }]
        },
        options: {
            ...chartDefaults,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'Rp ' + value.toLocaleString('id-ID');
                        }
                    }
                }
            }
        }
    };
}

/**
 * Get bar chart configuration
 * @param {Array} labels - Chart labels
 * @param {Array} datasets - Chart datasets
 * @returns {Object} Chart configuration
 */
function getBarChartConfig(labels, datasets) {
    return {
        type: 'bar',
        data: {
            labels: labels,
            datasets: datasets
        },
        options: {
            ...chartDefaults,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'Rp ' + value.toLocaleString('id-ID');
                        }
                    }
                }
            }
        }
    };
}

/**
 * Get doughnut/pie chart configuration
 * @param {Array} labels - Chart labels
 * @param {Array} data - Chart data
 * @param {Array} colors - Chart colors
 * @returns {Object} Chart configuration
 */
function getDoughnutChartConfig(labels, data, colors) {
    return {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors,
                borderColor: '#fff',
                borderWidth: 2,
                hoverOffset: 10
            }]
        },
        options: {
            ...chartDefaults,
            plugins: {
                ...chartDefaults.plugins,
                tooltip: {
                    ...chartDefaults.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: Rp ${value.toLocaleString('id-ID')} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    };
}

/**
 * Get pie chart configuration
 * @param {Array} labels - Chart labels
 * @param {Array} data - Chart data
 * @param {Array} colors - Chart colors
 * @returns {Object} Chart configuration
 */
function getPieChartConfig(labels, data, colors) {
    return {
        type: 'pie',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: colors,
                borderColor: '#fff',
                borderWidth: 2,
                hoverOffset: 10
            }]
        },
        options: {
            ...chartDefaults,
            plugins: {
                ...chartDefaults.plugins,
                tooltip: {
                    ...chartDefaults.plugins.tooltip,
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = context.parsed || 0;
                            const total = context.dataset.data.reduce((a, b) => a + b, 0);
                            const percentage = ((value / total) * 100).toFixed(1);
                            return `${label}: Rp ${value.toLocaleString('id-ID')} (${percentage}%)`;
                        }
                    }
                }
            }
        }
    };
}

/**
 * Get mixed chart configuration (bar and line)
 * @param {Array} labels - Chart labels
 * @param {Array} barData - Bar chart data
 * @param {Array} lineData - Line chart data
 * @returns {Object} Chart configuration
 */
function getMixedChartConfig(labels, barData, lineData) {
    return {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    type: 'bar',
                    label: 'Pemasukan',
                    data: barData[0],
                    backgroundColor: chartColors.success,
                    borderColor: chartColors.success,
                    borderWidth: 1,
                    borderRadius: 4
                },
                {
                    type: 'bar',
                    label: 'Pengeluaran',
                    data: barData[1],
                    backgroundColor: chartColors.danger,
                    borderColor: chartColors.danger,
                    borderWidth: 1,
                    borderRadius: 4
                }
            ]
        },
        options: {
            ...chartDefaults,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return 'Rp ' + value.toLocaleString('id-ID');
                        }
                    }
                }
            }
        }
    };
}

/**
 * Update chart with new data
 * @param {Chart} chart - Chart.js chart instance
 * @param {Array} labels - New labels
 * @param {Array|Object} data - New data
 */
function updateChartData(chart, labels, data) {
    chart.data.labels = labels;
    
    if (Array.isArray(data)) {
        chart.data.datasets[0].data = data;
    } else {
        chart.data.datasets = data;
    }
    
    chart.update('active');
}

/**
 * Generate random pastel color
 * @returns {string} Hex color code
 */
function generatePastelColor() {
    const colors = [
        '#FFB3BA', '#BAFFC9', '#BAE1FF', '#FFFFBA',
        '#FFD9BA', '#E0BBE4', '#FFB3E6', '#B3E5FC',
        '#C5E1A5', '#FFE0B2'
    ];
    return colors[Math.floor(Math.random() * colors.length)];
}

/**
 * Get gradient color
 * @param {Object} context - Chart context
 * @returns {CanvasGradient} Gradient object
 */
function getGradientColor(context) {
    const canvasElement = context.canvas;
    const gradient = canvasElement.getContext('2d').createLinearGradient(
        0, 0, 0, canvasElement.height
    );
    gradient.addColorStop(0, 'rgba(155, 136, 232, 0.3)');
    gradient.addColorStop(1, 'rgba(155, 136, 232, 0.01)');
    return gradient;
}

/**
 * Format number for chart display
 * @param {number} value - Value to format
 * @returns {string} Formatted value
 */
function formatChartValue(value) {
    if (value >= 1000000) {
        return (value / 1000000).toFixed(1) + 'M';
    } else if (value >= 1000) {
        return (value / 1000).toFixed(1) + 'K';
    }
    return value.toFixed(0);
}

/**
 * Create a budget comparison chart
 * @param {Array} categories - Category objects
 * @param {Array} spending - Spending amounts
 * @returns {Object} Chart configuration
 */
function getBudgetComparisonChartConfig(categories, spending) {
    const labels = categories.map(c => c.name);
    const budgets = categories.map(c => c.budget || 0);
    const colors = categories.map(c => c.color);

    return {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Budget',
                    data: budgets,
                    backgroundColor: 'rgba(155, 136, 232, 0.2)',
                    borderColor: chartColors.primary,
                    borderWidth: 2,
                    borderRadius: 4,
                    order: 2
                },
                {
                    label: 'Pengeluaran',
                    data: spending,
                    backgroundColor: colors,
                    borderColor: colors,
                    borderWidth: 1,
                    borderRadius: 4,
                    order: 1
                }
            ]
        },
        options: {
            ...chartDefaults,
            indexAxis: 'y',
            scales: {
                x: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatChartValue(value);
                        }
                    }
                }
            }
        }
    };
}

/**
 * Create a spending trend chart for multiple months
 * @param {Array} months - Month labels
 * @param {Array} incomeData - Income by month
 * @param {Array} expenseData - Expenses by month
 * @returns {Object} Chart configuration
 */
function getSpendingTrendChartConfig(months, incomeData, expenseData) {
    return {
        type: 'line',
        data: {
            labels: months,
            datasets: [
                {
                    label: 'Pemasukan',
                    data: incomeData,
                    borderColor: chartColors.success,
                    backgroundColor: 'rgba(144, 238, 144, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: chartColors.success,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                },
                {
                    label: 'Pengeluaran',
                    data: expenseData,
                    borderColor: chartColors.danger,
                    backgroundColor: 'rgba(255, 179, 186, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4,
                    pointRadius: 4,
                    pointBackgroundColor: chartColors.danger,
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2
                }
            ]
        },
        options: {
            ...chartDefaults,
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        callback: function(value) {
                            return formatChartValue(value);
                        }
                    }
                }
            }
        }
    };
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        chartDefaults,
        chartColors,
        getLineChartConfig,
        getBarChartConfig,
        getDoughnutChartConfig,
        getPieChartConfig,
        getMixedChartConfig,
        getBudgetComparisonChartConfig,
        getSpendingTrendChartConfig,
        updateChartData,
        generatePastelColor,
        formatChartValue
    };
}

console.log('📊 Chart configuration utilities loaded');
