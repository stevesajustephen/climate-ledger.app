import { useEffect, useState } from "react";
import { useAuth } from "react-oidc-context";
import { fetchRetailerOrders } from "../api/retailer.api";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import type { Order } from "../types/report";

interface EmissionsProps {
  retailerId: string;
}

export default function Emissions({ retailerId }: EmissionsProps) {
  const auth = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        if (auth.user?.id_token) {
          const data = await fetchRetailerOrders(
            auth.user?.id_token as string,
            retailerId,
          );

          const processedData = data.map((order: Order) => ({
            ...order,
            productionCo2Kg: Number(order.productionCo2Kg || 0),
            transportCo2Kg: Number(order.transportCo2Kg || 0),
          }));

          setOrders(processedData);
        }
      } catch (err) {
        console.error("Failed to load emissions data:", err);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [auth.user?.id_token, retailerId]);

  if (loading)
    return (
      <div className="p-8 text-gray-600">Loading emission analytics...</div>
    );

  return (
    <div className="p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Carbon Footprint Analytics
        </h1>
        <p className="text-gray-500">
          Visualizing the production and transport CO2 impact per order
        </p>
      </div>

      <div
        className="bg-white p-6 rounded-xl shadow-sm border border-gray-100"
        style={{ width: "100%", height: 450 }}
      >
        <ResponsiveContainer width="80%" height="100%">
          <BarChart
            data={orders}
            margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#f0f0f0"
            />
            <XAxis
              dataKey="orderId"
              tick={{ fontSize: 11 }}
              angle={-45}
              textAnchor="end"
              interval={0}
            />
            <YAxis
              tick={{ fontSize: 12 }}
              label={{
                value: "kg CO2e",
                angle: -90,
                position: "insideLeft",
                offset: 0,
                style: { textAnchor: "middle", fill: "#6b7280" },
              }}
            />
            <Tooltip
              cursor={{ fill: "#f9fafb" }}
              contentStyle={{
                borderRadius: "8px",
                border: "none",
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
              formatter={(value: number | string | unknown) => {
                const numValue = Number(value);
                return [`${numValue.toFixed(2)} kg`, ""];
              }}
            />
            <Legend
              verticalAlign="top"
              align="right"
              wrapperStyle={{ paddingBottom: "20px" }}
            />

            <Bar
              dataKey="productionCo2Kg"
              name="Production"
              stackId="a"
              fill="#d06519ff"
              barSize={20}
            />
            <Bar
              dataKey="transportCo2Kg"
              name="Transport"
              stackId="a"
              fill="#3b82f6"
              barSize={20}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
