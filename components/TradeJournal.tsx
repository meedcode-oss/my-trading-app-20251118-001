
import React, { useState } from 'react';
import { Trade, TradeResult } from '../types';
import { Card } from './ui/Card';

interface TradeJournalProps {
  trades: Trade[];
}

const TradeJournal: React.FC<TradeJournalProps> = ({ trades }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTrades = trades.filter(trade =>
    trade.asset.toLowerCase().includes(searchTerm.toLowerCase()) ||
    trade.setup.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a,b) => b.date.getTime() - a.date.getTime());

  const getResultColor = (result?: TradeResult) => {
    switch (result) {
      case TradeResult.Win:
        return 'text-green-400';
      case TradeResult.Loss:
        return 'text-red-400';
      case TradeResult.BreakEven:
        return 'text-yellow-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-white">Trade Journal</h1>
      <Card>
        <div className="flex justify-between items-center mb-4">
          <input
            type="text"
            placeholder="Search by asset or setup..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-[#0D1117] border-2 border-cyan-500/30 rounded-lg p-2 text-gray-200 focus:outline-none focus:ring-1 focus:ring-cyan-500"
          />
          <button className="bg-cyan-500/20 text-cyan-400 px-4 py-2 rounded-lg hover:bg-cyan-500/30">
            Export PDF/Excel
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-700">
            <thead className="bg-[#0D1117]">
              <tr>
                <th scope="col" className="py-3.5 px-3 text-left text-sm font-semibold text-gray-300">Date</th>
                <th scope="col" className="py-3.5 px-3 text-left text-sm font-semibold text-gray-300">Asset</th>
                <th scope="col" className="py-3.5 px-3 text-left text-sm font-semibold text-gray-300">Setup</th>
                <th scope="col" className="py-3.5 px-3 text-left text-sm font-semibold text-gray-300">Direction</th>
                <th scope="col" className="py-3.5 px-3 text-left text-sm font-semibold text-gray-300">Result</th>
                <th scope="col" className="py-3.5 px-3 text-left text-sm font-semibold text-gray-300">R:R</th>
                <th scope="col" className="py-3.5 px-3 text-left text-sm font-semibold text-gray-300">Discipline</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800 bg-[#161B22]">
              {filteredTrades.map((trade) => (
                <tr key={trade.id} className="hover:bg-gray-700/50">
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-400">{trade.date.toLocaleDateString()}</td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm font-medium text-white">{trade.asset}</td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">{trade.setup}</td>
                  <td className={`whitespace-nowrap px-3 py-4 text-sm font-bold ${trade.direction === 'Buy' ? 'text-green-500' : 'text-red-500'}`}>{trade.direction}</td>
                  <td className={`whitespace-nowrap px-3 py-4 text-sm font-bold ${getResultColor(trade.result)}`}>{trade.result || 'Open'}</td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">{trade.risk.rrRatio}:1</td>
                  <td className="whitespace-nowrap px-3 py-4 text-sm text-gray-300">{trade.disciplineScore}/10</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default TradeJournal;
