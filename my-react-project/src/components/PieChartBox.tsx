import { Bar, BarChart, CartesianGrid, Label, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { CustomTooltip } from "./AreaChartBox";

const productSales = [
    {
        name: "Jan",
        product1: 4000,
        product2: 2400,
    },
    {
        name: "Feb",
        product1: 2300,
        product2: 2400,
    },
    {
        name: "Mar",
        product1: 4400,
        product2: 5100,
    },
    {
        name: "Apr",
        product1: 1200,
        product2: 2200,
    },
    {
        name: "May",
        product1: 3300,
        product2: 4500,
    },
    {
        name: "June",
        product1: 5300,
        product2: 5000,
    },
    {
        name: "July",
        product1: 1200,
        product2: 7300,
    },
];


const PieChartBox = () => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart
                accessibilityLayer
                barCategoryGap="10%"
                barGap={4}
                data={productSales}
                layout="horizontal"
                margin={{
                    bottom: 0,
                    left: 0,
                    right: 0,
                    top: 0
                }}
                stackOffset="none"
                syncMethod="index"
            >
                <YAxis stroke="white" />
                <XAxis stroke="white" dataKey="name"/>
                <Legend />
                <CartesianGrid strokeDasharray="5 5" />
                <Tooltip content={<CustomTooltip active={undefined} payload={undefined} label={undefined} />} />
                <Bar
                    dataKey="product1"
                    stroke="#2563eb"
                    fill="#3b82f6"
                />
                <Bar
                    dataKey="product2"
                    stroke="#8BC7F7"
                    fill="#579ED7"
                />
            </BarChart>
        </ResponsiveContainer>
    );
}

export default PieChartBox;