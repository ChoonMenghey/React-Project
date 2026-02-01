
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Legend, Tooltip, Label } from "recharts";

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

const AreaChartBox = () => {
    return (
        <ResponsiveContainer width="100%" height="100%">
            <AreaChart width={500} height={400} data={productSales}>
                <YAxis stroke="white"/>
                <XAxis stroke="white" dataKey="name"/>
                <CartesianGrid strokeDasharray="5 5" />
                <Tooltip content={<CustomTooltip active={undefined} payload={undefined} label={undefined} />} />
                <Legend />
                <Area
                    type="monotone"
                    dataKey="product1"
                    stroke="#2563eb"
                    fill="#3b82f6"
                    stackId="1"
                />
                <Area
                    type="monotone"
                    dataKey="product2"
                    stroke="#8BC7F7"
                    fill="#579ED7"
                    stackId="1"
                />
            </AreaChart>
        </ResponsiveContainer>
    );
}

export const CustomTooltip = ({active, payload, label}) => {
    if(active && payload && payload.length) {
        return (
            <div className="p-4 bg-slate-900 flex flex-col gap-4 rounded-md">
                <p className="text-medium text-lg">{label}</p>
                <p className="text-sm text-blue-400">
                    Product 1:
                    <span className="ml-2">${payload[0].value}</span>
                </p>
                <p className="text-sm text-indigo-400">
                    Product 2:
                    <span className="ml-2">${payload[1].value}</span>
                </p>
            </div>
        );
    }
};

export default AreaChartBox;