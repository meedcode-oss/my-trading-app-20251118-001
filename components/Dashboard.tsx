import React from 'react';
import { Trade, TradeResult, TradeSetup } from '../types';
import { Card } from './ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { DisciplineScoreIcon, StarIcon, TotalTradesIcon, WinRateIcon } from './ui/icons';

interface DashboardProps {
  trades: Trade[];
}

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string; colorClass: string }> = ({ icon, label, value, colorClass }) => (
    <Card className={`flex flex-col items-center justify-center text-center p-4`}>
        <div className={`mb-2 text-3xl ${colorClass}`}>{icon}</div>
        <p className="text-sm text-gray-400">{label}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
    </Card>
);


const Dashboard: React.FC<DashboardProps> = ({ trades }) => {
    if (!trades || trades.length === 0) {
        return <div className="text-center p-10"><h1 className="text-2xl">No Trading Data</h1><p>Start by adding a new trade.</p></div>
    }

    const totalTrades = trades.length;
    const wins = trades.filter(t => t.result === TradeResult.Win).length;
    const winRate = totalTrades > 0 ? ((wins / totalTrades) * 100).toFixed(1) : '0';
    const avgDiscipline = trades.reduce((acc, t) => acc + (t.disciplineScore || 0), 0) / totalTrades;

    const setupCounts = trades.reduce((acc, trade) => {
        if(trade.result === TradeResult.Win) {
            acc[trade.setup] = (acc[trade.setup] || 0) + 1;
        }
        return acc;
    }, {} as Record<TradeSetup, number>);

    const bestSetup = Object.entries(setupCounts).sort(([,a],[,b]) => b-a)[0]?.[0] || 'N/A';
    
    // Optimized equity curve calculation for better performance (O(n))
    let cumulativePnl = 0;
    const equityData = trades.map((trade, index) => {
        const riskAmount = trade.risk?.riskAmount || 0;
        const rrRatio = trade.risk?.rrRatio || 0;

        if (trade.result === TradeResult.Win) {
            cumulativePnl += riskAmount * rrRatio;
        } else if (trade.result === TradeResult.Loss) {
            cumulativePnl -= riskAmount;
        }
        // For BreakEven or open trades, PNL is 0, so cumulativePnl is unchanged.
        
        return { name: `Trade ${index + 1}`, equity: 10000 + cumulativePnl }; // Assuming 10k start
    });

    const resultData = [
        { name: 'Profitable', value: trades.filter(t => t.result === TradeResult.Win).length },
        { name: 'Losing', value: trades.filter(t => t.result === TradeResult.Loss).length }
    ];

    const today = new Date().toDateString();
    const todaysTrades = trades.filter(t => t.date.toDateString() === today);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-white">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard icon={<WinRateIcon />} label="Win Rate" value={`${winRate}%`} colorClass="text-cyan-400" />
        <StatCard icon={<DisciplineScoreIcon />} label="Discipline Score" value={avgDiscipline.toFixed(1) + '/10'} colorClass="text-cyan-400" />
        <StatCard icon={<TotalTradesIcon />} label="Total Trades" value={String(totalTrades)} colorClass="text-cyan-400" />
        <StatCard icon={<StarIcon />} label="Best Performing" value={bestSetup} colorClass="text-cyan-400" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
            <h2 className="text-xl font-semibold mb-4">Equity Curve</h2>
            <ResponsiveContainer width="100%" height={300}>
                <LineChart data={equityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none' }} />
                    <Line type="monotone" dataKey="equity" stroke="#39D3E8" strokeWidth={2} dot={false} />
                </LineChart>
            </ResponsiveContainer>
        </Card>
        <Card>
            <h2 className="text-xl font-semibold mb-4">Profitable vs Losing Setups</h2>
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={resultData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="name" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none' }} />
                    <Bar dataKey="value" fill="#39D3E8" />
                </BarChart>
            </ResponsiveContainer>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Today's Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-[#0D1117] rounded-lg">
                <p className="text-gray-400">Trades Taken</p>
                <p className="text-3xl font-bold">{todaysTrades.length}</p>
            </div>
            <div className="text-center p-4 bg-[#0D1117] rounded-lg">
                <p className="text-gray-400">Setup Used</p>
                <p className="text-3xl font-bold">{todaysTrades[0]?.setup || 'N/A'}</p>
            </div>
            <div className="text-center p-4 bg-[#0D1117] rounded-lg">
                <p className="text-gray-400">Mistakes Detected</p>
                <p className="text-3xl font-bold">{todaysTrades.filter(t => t.disciplineScore && t.disciplineScore < 7).length}</p>
            </div>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;