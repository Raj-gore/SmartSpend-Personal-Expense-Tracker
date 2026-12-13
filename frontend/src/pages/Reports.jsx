
import { useEffect, useState } from 'react'
import { Bar, Doughnut } from 'react-chartjs-2'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

import { getMonthlyReport } from '../services/dashboardService'

import {
  getExpenseCategorySummary,
  getDailyExpenseSummary
} from '../services/expenseService'

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
)

function Reports() {
  const currentDate = new Date()
  const currentYear = currentDate.getFullYear()
  const currentMonth = currentDate.getMonth() + 1
  const currentDay = currentDate.getDate()

  const [year, setYear] = useState(currentYear)
  const [month, setMonth] = useState(currentMonth)

  const [report, setReport] = useState([])
  const [categorySummary, setCategorySummary] = useState([])
  const [dailySummary, setDailySummary] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const months = [
    'January', 'February', 'March', 'April',
    'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December'
  ]

  const formatCurrency = (amount) => {
    return `₹${Number(amount ?? 0).toLocaleString('en-IN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    })}`
  }

  // Selected month's date range
  const startDate =
    `${year}-${String(month).padStart(2, '0')}-01`

  const lastDay = new Date(year, month, 0).getDate()

  const endDate =
    `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`

  // Show only dates up to today in the daily spending section
  const selectedLastDay =
    year === currentYear && month === currentMonth
      ? currentDay
      : lastDay

  // Fetch reports
  useEffect(() => {
    const fetchReports = async () => {
      setLoading(true)
      setError('')

      try {
        const [
          monthlyData,
          categoryData,
          dailyData
        ] = await Promise.all([
          getMonthlyReport(year),
          getExpenseCategorySummary(),
          getDailyExpenseSummary(startDate, endDate)
        ])

        setReport(monthlyData)
        setCategorySummary(categoryData)
        setDailySummary(dailyData)
      } catch (err) {
        setError(
          err.response?.data?.message ||
          'Unable to load reports. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchReports()
  }, [year, month])

  // Map actual expenses by date
  const dailyDataMap = new Map(
    dailySummary.map((item) => [
      item.expenseDate,
      Number(item.totalAmount)
    ])
  )

  // Daily spending up to today (or entire past month)
  const completeDailySummary = Array.from(
    { length: selectedLastDay },
    (_, index) => {
      const day = index + 1

      const date =
        `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`

      return {
        expenseDate: date,
        totalAmount: dailyDataMap.get(date) ?? 0
      }
    }
  )

  // Future-dated expenses shown separately
  const futureExpenses = dailySummary.filter(
    (item) => Number(item.expenseDate.slice(8, 10)) > selectedLastDay
  )

  const futureTotal = futureExpenses.reduce(
    (total, item) => total + Number(item.totalAmount),
    0
  )

  // Actual daily spending total
  const dailyTotal = completeDailySummary.reduce(
    (total, item) => total + Number(item.totalAmount),
    0
  )

  // Monthly income vs expenses chart
  const chartData = {
    labels: report.map((item) => item.month),
    datasets: [
      {
        label: 'Income',
        data: report.map((item) => Number(item.totalIncome)),
        backgroundColor: '#16a34a'
      },
      {
        label: 'Expenses',
        data: report.map((item) => Number(item.totalExpenses)),
        backgroundColor: '#dc2626'
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top'
      },
      title: {
        display: true,
        text: `Monthly Income vs Expenses - ${year}`
      },
      tooltip: {
        callbacks: {
          label: (context) =>
            `${context.dataset.label}: ${formatCurrency(context.raw)}`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }

  // All-time category-wise expense chart
  const categoryChartData = {
    labels: categorySummary.map((item) => item.category),
    datasets: [
      {
        label: 'Expenses',
        data: categorySummary.map((item) =>
          Number(item.totalAmount)
        ),
        backgroundColor: [
          '#2563eb',
          '#16a34a',
          '#f59e0b',
          '#dc2626',
          '#9333ea',
          '#0891b2',
          '#db2777',
          '#64748b'
        ],
        borderWidth: 2,
        borderColor: '#ffffff'
      }
    ]
  }

  const categoryChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right'
      },
      title: {
        display: true,
        text: 'All-Time Expenses by Category'
      },
      tooltip: {
        callbacks: {
          label: (context) =>
            `${context.label}: ${formatCurrency(context.raw)}`
        }
      }
    }
  }

  // Daily expense chart
  const dailyChartData = {
    labels: completeDailySummary.map((item) => {
      const date = new Date(`${item.expenseDate}T00:00:00`)

      return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short'
      })
    }),
    datasets: [
      {
        label: 'Daily Expenses',
        data: completeDailySummary.map((item) =>
          Number(item.totalAmount)
        ),
        backgroundColor: '#2563eb',
        borderRadius: 6
      }
    ]
  }

  const dailyChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: true,
        text: `Daily Spending - ${months[month - 1]} ${year}`
      },
      tooltip: {
        callbacks: {
          label: (context) =>
            `Spent: ${formatCurrency(context.raw)}`
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true
      }
    }
  }

  return (
    <div className="page-container">

      <div className="page-heading">
        <h1>Expense Reports</h1>
        <p>Analyze your income and expenses in detail.</p>
      </div>

      {/* Year and month filters */}
      <div className="report-filter">

        <label htmlFor="report-year">Select Year:</label>

        <select
          id="report-year"
          value={year}
          onChange={(event) =>
            setYear(Number(event.target.value))
          }
        >
          {Array.from({ length: 5 }, (_, index) =>
            currentYear - index
          ).map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>

        <label htmlFor="report-month">Select Month:</label>

        <select
          id="report-month"
          value={month}
          onChange={(event) =>
            setMonth(Number(event.target.value))
          }
        >
          {months.map((item, index) => (
            <option key={item} value={index + 1}>
              {item}
            </option>
          ))}
        </select>

      </div>

      {loading && <p>Loading reports...</p>}

      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <>

          {/* Daily expense summary */}
          <section className="report-chart-section">

            <h2>Daily Expense Summary</h2>

            <div className="summary">
              <div className="summary-card">
                <h3>Actual Spending</h3>
                <h2>{formatCurrency(dailyTotal)}</h2>
                <p>{months[month - 1]} {year}</p>
              </div>
            </div>

            <div className="report-chart">
              <Bar
                data={dailyChartData}
                options={dailyChartOptions}
              />
            </div>

            <div className="expense-table-section">

              <h2>Daily Expense Breakdown</h2>

              <div className="table-wrapper">
                <table className="expense-table">

                  <thead>
                    <tr>
                      <th>Date</th>
                      <th>Total Expenses</th>
                    </tr>
                  </thead>

                  <tbody>
                    {completeDailySummary.map((item) => (
                      <tr key={item.expenseDate}>
                        <td>
                          {new Date(
                            `${item.expenseDate}T00:00:00`
                          ).toLocaleDateString('en-IN', {
                            day: '2-digit',
                            month: 'long',
                            year: 'numeric'
                          })}
                        </td>

                        <td className="expense-text">
                          {formatCurrency(item.totalAmount)}
                        </td>
                      </tr>
                    ))}
                  </tbody>

                  <tfoot>
                    <tr>
                      <th>Total Actual Spending</th>
                      <th>{formatCurrency(dailyTotal)}</th>
                    </tr>
                  </tfoot>

                </table>
              </div>
            </div>

            {/* Future-dated expenses */}
            {futureExpenses.length > 0 && (
              <div className="expense-table-section">

                <h2>Future-Dated Expenses</h2>

                <p>
                  These expenses have dates after today.
                  They are included in the monthly report,
                  but not in actual spending yet.
                </p>

                <div className="table-wrapper">
                  <table className="expense-table">

                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Total Expenses</th>
                      </tr>
                    </thead>

                    <tbody>
                      {futureExpenses.map((item) => (
                        <tr key={item.expenseDate}>
                          <td>
                            {new Date(
                              `${item.expenseDate}T00:00:00`
                            ).toLocaleDateString('en-IN', {
                              day: '2-digit',
                              month: 'long',
                              year: 'numeric'
                            })}
                          </td>

                          <td className="expense-text">
                            {formatCurrency(item.totalAmount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>

                    <tfoot>
                      <tr>
                        <th>Future-Dated Total</th>
                        <th>{formatCurrency(futureTotal)}</th>
                      </tr>
                    </tfoot>

                  </table>
                </div>
              </div>
            )}

          </section>

          {/* Monthly income vs expenses */}
          <section className="report-chart-section">

            <h2>Income vs Expenses</h2>

            <div className="report-chart">
              <Bar
                data={chartData}
                options={chartOptions}
              />
            </div>

          </section>

          {/* Category-wise expense chart */}
          <section className="report-chart-section">

            <h2>Category-wise Expense Distribution</h2>

            {categorySummary.length > 0 ? (
              <div className="category-chart">
                <Doughnut
                  data={categoryChartData}
                  options={categoryChartOptions}
                />
              </div>
            ) : (
              <p>No expense data available for category chart.</p>
            )}

          </section>

          {/* Monthly breakdown */}
          <section className="expense-table-section">

            <h2>Monthly Breakdown - {year}</h2>

            <div className="table-wrapper">
              <table className="expense-table">

                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Income</th>
                    <th>Expenses</th>
                    <th>Difference</th>
                  </tr>
                </thead>

                <tbody>
                  {report.map((item) => (
                    <tr key={item.month}>
                      <td>{item.month}</td>

                      <td className="income-text">
                        {formatCurrency(item.totalIncome)}
                      </td>

                      <td className="expense-text">
                        {formatCurrency(item.totalExpenses)}
                      </td>

                      <td>
                        {formatCurrency(
                          Number(item.totalIncome) -
                          Number(item.totalExpenses)
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>

          </section>

        </>
      )}

    </div>
  )
}

export default Reports
