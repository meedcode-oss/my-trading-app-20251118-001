
import React from 'react';
import { Trade, TradeSetup, TradeResult, TradeSession } from '../types';
import { Card } from './ui/Card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface AnalyticsProps {
  trades: Trade[];
}

const Analytics: React.FC<AnalyticsProps> = ({ trades }) => {
  if (!trades || trades.length === 0) {
    return <div className="text-center p-10"><h1 className="text-2xl">No Trading Data</h1><p>Complete some trades to see analytics.</p></div>
  }

  const setupPerformance = Object.values(TradeSetup).map(setup => {
    const setupTrades = trades.filter(t => t.setup === setup);
    const wins = setupTrades.filter(t => t.result === TradeResult.Win).length;
    const losses = setupTrades.filter(t => t.result === TradeResult.Loss).length;
    return { name: setup, wins, losses };
  });

  const sessionPerformance = Object.values(TradeSession).map(session => {
    const sessionTrades = trades.filter(t => t.session === session);
    const wins = sessionTrades.filter(t => t.result === TradeResult.Win).length;
    return { name: session, value: wins };
  });
  
  const COLORS = ['#00A9C0', '#007A8D', '#00E5FF'];

  const totalPL = trades.reduce((acc, trade) => {
    if (trade.result === TradeResult.Win) {
      return acc + (trade.risk.riskAmount * trade.risk.rrRatio);
    }
    if (trade.result === TradeResult.Loss) {
      return acc - trade.risk.riskAmount;
    }
    return acc;
  }, 0);
  
  const avgRR = trades.reduce((acc, t) => acc + (t.risk.rrRatio || 0), 0) / trades.length;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Analytics</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center">
          <p className="text-gray-400">Net Profit/Loss</p>
          <p className={`text-3xl font-bold ${totalPL >= 0 ? 'text-green-400' : 'text-red-400'}`}>${totalPL.toFixed(2)}</p>
        </Card>
        <Card className="text-center">
          <p className="text-gray-400">Total Trades</p>
          <p className="text-3xl font-bold">{trades.length}</p>
        </Card>
        <Card className="text-center">
          <p className="text-gray-400">Average R:R</p>
          <p className="text-3xl font-bold">{avgRR.toFixed(2)}:1</p>
        </Card>
      </div>

      <Card>
        <h2 className="text-xl font-semibold mb-4">Setup Performance (Wins vs. Losses)</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={setupPerformance}>
            <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
            <XAxis dataKey="name" stroke="#9CA3AF" fontSize={12} />
            <YAxis stroke="#9CA3AF" />
            <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none' }} />
            <Bar dataKey="wins" stackId="a" fill="#22C55E" name="Wins" />
            <Bar dataKey="losses" stackId="a" fill="#EF4444" name="Losses" />
          </BarChart>
        </ResponsiveContainer>
      </Card>
      
      <Card>
        <h2 className="text-xl font-semibold mb-4">Winning Trades by Session</h2>
         <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={sessionPerformance}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                nameKey="name"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {sessionPerformance.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: '#1F2937', border: 'none' }}/>
            </PieChart>
          </ResponsiveContainer>
      </Card>
    </div>
  );
};

export default Analytics;
