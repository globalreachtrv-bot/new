
import { useEffect, useState } from "react";
import { Navbar } from "@/components/Navbar";
import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const ADMIN_PASSWORD = "Z@asdr9090";

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [totalVisitors, setTotalVisitors] = useState(0);
  const [dailyData, setDailyData] = useState<any[]>([]);
  const [monthlyData, setMonthlyData] = useState<any[]>([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    if (password === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setError("");
    } else {
      setError("Invalid password");
    }
  };

  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchData = async () => {
      // Fetch total visitors
      const { count } = await supabase
        .from('visitors')
        .select('*', { count: 'exact' });
      
      setTotalVisitors(count || 0);

      // Fetch daily visitors for the last 7 days
      const { data: dailyVisits } = await supabase
        .from('visitors')
        .select('visit_date')
        .gte('visit_date', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString());

      const dailyStats = dailyVisits?.reduce((acc: any, curr: any) => {
        const date = new Date(curr.visit_date).toLocaleDateString();
        acc[date] = (acc[date] || 0) + 1;
        return acc;
      }, {});

      const dailyChartData = Object.entries(dailyStats || {}).map(([date, count]) => ({
        date,
        visits: count,
      }));

      setDailyData(dailyChartData);

      // Fetch monthly visitors
      const { data: monthlyVisits } = await supabase
        .from('visitors')
        .select('visit_date')
        .gte('visit_date', new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString());

      const monthlyStats = monthlyVisits?.reduce((acc: any, curr: any) => {
        const month = new Date(curr.visit_date).toLocaleDateString('en-US', { month: 'short' });
        acc[month] = (acc[month] || 0) + 1;
        return acc;
      }, {});

      const monthlyChartData = Object.entries(monthlyStats || {}).map(([month, count]) => ({
        month,
        visits: count,
      }));

      setMonthlyData(monthlyChartData);
    };

    fetchData();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="container mx-auto px-4 pt-32 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-md mx-auto"
          >
            <Card className="p-6">
              <h1 className="text-2xl font-bold mb-4 font-tajawal">Admin Login</h1>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full p-2 border rounded mb-4"
              />
              {error && <p className="text-red-500 mb-4">{error}</p>}
              <Button onClick={handleLogin} className="w-full">Login</Button>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="container mx-auto px-4 pt-32 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold mb-4 font-tajawal">Visitor Statistics</h1>
          <p className="text-xl mb-8">Total Visitors: {totalVisitors}</p>

          <div className="grid grid-cols-1 gap-8">
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4 font-tajawal">Daily Visitors (Last 7 Days)</h2>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={dailyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="visits" stroke="#8884d8" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4 font-tajawal">Monthly Visitors</h2>
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="visits" stroke="#82ca9d" />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Admin;
