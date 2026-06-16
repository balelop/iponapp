// ===== iPon Chart Typography (Passbook) =====
Chart.defaults.font.family = "'Hanken Grotesk', sans-serif";
Chart.defaults.font.size = 12;
Chart.defaults.color = "#7d7563";

if (Chart.defaults.plugins?.legend?.labels) {
    Chart.defaults.plugins.legend.labels.usePointStyle = true;
}

Chart.defaults.plugins.legend.labels.font = { family: "'Hanken Grotesk', sans-serif", size: 12 };
Chart.defaults.plugins.tooltip.titleFont = { family: "'Hanken Grotesk', sans-serif" };
Chart.defaults.plugins.tooltip.bodyFont = { family: "'Hanken Grotesk', sans-serif" };


document.addEventListener(
'DOMContentLoaded',
() => {

    const data =
        window.analyticsData;

    const textColor =
        '#7d7563';

    const gridColor =
        '#e4dac3';

    // Warm "Passbook" categorical palette
    const categoryPalette = [
        '#1d6b4b',
        '#caa24a',
        '#b6432f',
        '#356b7c',
        '#2f8a62',
        '#a9812f',
        '#d4663f',
        '#5a8a99'
    ];

    // CATEGORY

    new Chart(
        document.getElementById(
            'categoryChart'
        ),
        {
            type:'doughnut',

            data:{
                labels:
                    data.category.labels,

                datasets:[
                    {
                        data:
                            data.category.data,

                        backgroundColor:categoryPalette,

                        borderColor:'#fffdf7',

                        borderWidth:2
                    }
                ]
            },

            options:{
                plugins:{
                    legend:{
                        labels:{
                            color:textColor,
                            font:{
                                family:"'Hanken Grotesk', sans-serif",
                                size:12
                            }
                        }
                    }
                }
            }
        }
    );

    // INCOME VS EXPENSE

    new Chart(
        document.getElementById(
            'incomeExpenseChart'
        ),
        {
            type:'bar',

            data:{
                labels:
                    data.incomeExpense.labels,

                datasets:[
                    {
                        label:'Amount',

                        data:
                            data.incomeExpense.data,

                        backgroundColor:[
                            '#1d6b4b',
                            '#b6432f'
                        ],

                        borderRadius:6
                    }
                ]
            },

            options:{
                plugins:{
                    legend:{
                        labels:{
                            color:textColor,
                            font:{
                                family:"'Hanken Grotesk', sans-serif",
                                size:12
                            }
                        }
                    }
                },

                scales:{
                    x:{
                        ticks:{
                            color:textColor,
                            font:{
                                family:"'Hanken Grotesk', sans-serif",
                                size:12
                            }
                        },
                        grid:{
                            color:gridColor
                        }
                    },
                    y:{
                        ticks:{
                            color:textColor,
                            font:{
                                family:"'Hanken Grotesk', sans-serif",
                                size:12
                            }
                        },
                        grid:{
                            color:gridColor
                        }
                    }
                }
            }
        }
    );

    // MONTHLY

    new Chart(
        document.getElementById(
            'monthlyChart'
        ),
        {
            type:'line',

            data:{
                labels:
                    data.monthly.labels,

                datasets:[
                    {
                        label:'Income',

                        data:
                            data.monthly.income,

                        borderColor:'#1d6b4b',

                        backgroundColor:
                            'rgba(29,107,75,.15)',

                        fill:true,

                        tension:.35
                    },

                    {
                        label:'Expense',

                        data:
                            data.monthly.expense,

                        borderColor:'#b6432f',

                        backgroundColor:
                            'rgba(182,67,47,.14)',

                        fill:true,

                        tension:.35
                    }
                ]
            },

            options:{
                plugins:{
                    legend:{
                        labels:{
                            color:textColor,
                            font:{
                                family:"'Hanken Grotesk', sans-serif",
                                size:12
                            }
                        }
                    }
                },

                scales:{
                    x:{
                        ticks:{
                            color:textColor,
                            font:{
                                family:"'Hanken Grotesk', sans-serif",
                                size:12
                            }
                        },
                        grid:{
                            color:gridColor
                        }
                    },
                    y:{
                        ticks:{
                            color:textColor,
                            font:{
                                family:"'Hanken Grotesk', sans-serif",
                                size:12
                            }
                        },
                        grid:{
                            color:gridColor
                        }
                    }
                }
            }
        }
    );

});
