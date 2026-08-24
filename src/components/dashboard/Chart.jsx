import { useMemo, useState } from "react"
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Area,
    LabelList
} from "recharts"

function Chart({ subscriptions }) {

    const [monthRange, setMonthRange] = useState(6)

    const monthlyData = useMemo(() => {

        const data = []
        const today = new Date()

        for (let i = monthRange - 1; i >= 0; i--) {

            const date = new Date(
                today.getFullYear(),
                today.getMonth() - i,
                1
            )

            const year = date.getFullYear()
            const month = date.getMonth()

            let total = 0

            subscriptions.forEach((subscription) => {

                const startDate = new Date(subscription.startDate)

                const endDate = subscription.endDate
                    ? new Date(subscription.endDate)
                    : null

                const oneMonthLater = new Date(startDate)
                oneMonthLater.setMonth(
                    oneMonthLater.getMonth() + 1
                )

                const deletedBeforePayment =
                    endDate &&
                    endDate < oneMonthLater

                if (deletedBeforePayment) {
                    return
                }

                const isActive =
                    startDate <= new Date(year, month + 1, 0) &&
                    (!endDate || endDate >= date)

                if (isActive) {
                    total += Number(subscription.price)
                }

            })

            data.push({
                month: date.toLocaleString("tr-TR", {
                    month: "short",
                    year: "numeric"
                }),
                total
            })

        }

        return data

    }, [subscriptions, monthRange])


    const monthlyTotal = subscriptions
        .filter((subscription) => subscription.endDate === null)
        .reduce(
            (total, subscription) =>
                total + Number(subscription.price),
            0
        )


    const latestMonth =
        monthlyData[monthlyData.length - 1]?.month || ""


    return (
        <div
            id="monthly-chart"
            className="card chart-container"
        >

            <div className="chart-top">

                <h2 className="section-title chart-title">
                    Aylık Harcama Grafiği
                </h2>

                <select
                    id="month-range"
                    value={monthRange}
                    onChange={(e) =>
                        setMonthRange(Number(e.target.value))
                    }
                    className="form-select chart-range-select"
                >
                    <option value={3}>Son 3 Ay</option>
                    <option value={6}>Son 6 Ay</option>
                    <option value={9}>Son 9 Ay</option>
                    <option value={12}>Son 12 Ay</option>
                </select>

            </div>


            <div className="chart-wrapper">

                <ResponsiveContainer
                    width="100%"
                    height="100%"
                >
                    <LineChart
                        data={monthlyData}
                        margin={{
                            top: 20,
                            right: 10,
                            left: 0,
                            bottom: 0
                        }}
                    >

                        <CartesianGrid
                            vertical={false}
                            strokeDasharray="3 3"
                            stroke="#eceff3"
                        />

                        <XAxis
                            dataKey="month"
                            tickLine={false}
                            axisLine={false}
                            tick={{ fill: "#667085", fontSize: 12 }}
                        />

                        <YAxis
                            tickLine={false}
                            axisLine={false}
                            tick={{ fill: "#667085", fontSize: 12 }}
                            tickFormatter={(value) => `${value}`}
                        />

                        <Tooltip
                            formatter={(value) => [
                                `${Number(value).toLocaleString("tr-TR")} TL`,
                                "Toplam"
                            ]}
                            labelFormatter={(label) => label}
                            contentStyle={{
                                borderRadius: "10px",
                                border: "1px solid #e4e7ec",
                                boxShadow: "0 8px 20px rgba(15,23,42,0.08)"
                            }}
                        />

                        <Area
                            type="monotone"
                            dataKey="total"
                            stroke="none"
                            fill="#f97316"
                            fillOpacity={0.08}
                        />

                        <Line
                            type="monotone"
                            dataKey="total"
                            stroke="#f97316"
                            strokeWidth={2.5}
                            dot={{
                                r: 4,
                                fill: "#f97316",
                                stroke: "#f97316"
                            }}
                            activeDot={{
                                r: 5,
                                fill: "#f97316",
                                stroke: "#f97316"
                            }}
                        >
                            <LabelList
                                dataKey="total"
                                position="top"
                                formatter={(value) => `${value} TL`}
                                style={{
                                    fill: "#f97316",
                                    fontSize: 12,
                                    fontWeight: 600
                                }}
                            />
                        </Line>

                    </LineChart>
                </ResponsiveContainer>

            </div>


            <div className="chart-summary-box">

                <div className="chart-summary-icon">
                    🧾
                </div>

                <div className="chart-summary-content">

                    <p className="chart-summary-title">
                        Toplam Aylık Harcama
                    </p>

                    <p className="chart-summary-value">
                        {monthlyTotal.toLocaleString("tr-TR", {
                            style: "currency",
                            currency: "TRY"
                        })}
                        <span className="chart-summary-month">
                            {" "}
                            ({latestMonth})
                        </span>
                    </p>

                </div>

            </div>

        </div>
    )
}

export default Chart