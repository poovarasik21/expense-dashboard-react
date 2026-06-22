import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

function Analytics({ transactions }) {
  const categoryTotals = {};

  transactions.forEach((item) => {
    if (item.type === "Expense") {
      categoryTotals[item.category] =
        (categoryTotals[item.category] || 0) +
        item.amount;
    }
  });

  const chartData = Object.entries(categoryTotals).map(
    ([category, amount]) => ({
      name: category,
      value: amount,
    })
  );

  const colors = [
    "#3b82f6",
    "#8b5cf6",
    "#22c55e",
    "#f59e0b",
    "#ef4444",
    "#06b6d4",
    "#ec4899",
  ];

  const topCategory =
    chartData.length > 0
      ? chartData.reduce((a, b) =>
          a.value > b.value ? a : b
        )
      : null;

  return (
    <div className="card analytics-card">
      <h2>📊 Expense Analytics</h2>

      {chartData.length === 0 ? (
        <div className="empty-state">
          <h3>No Analytics Yet</h3>
          <p>
            Add some expenses to see charts and
            insights.
          </p>
        </div>
      ) : (
        <>
          <ResponsiveContainer
            width="100%"
            height={300}
          >
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="45%"
                outerRadius={90}
                label
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={
                      colors[
                        index % colors.length
                      ]
                    }
                  />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>

          {topCategory && (
            <div className="insight-card">
              <h3>
                🏆 Top Spending Category
              </h3>

              <p>
                {topCategory.name}
              </p>

              <strong>
                ₹{topCategory.value}
              </strong>
            </div>
          )}

          {topCategory && (
            <div className="smart-insight">
              <h3>💡 Smart Insight</h3>

              <p>
                Most of your spending is on{" "}
                <strong>
                  {topCategory.name}
                </strong>
                . Consider monitoring this
                category to improve savings.
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Analytics;