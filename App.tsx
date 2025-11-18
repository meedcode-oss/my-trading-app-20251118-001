
import React, { useState } from 'react';
import { Page, Trade } from './types';
import Dashboard from './components/Dashboard';
import NewTradeWizard from './components/NewTradeWizard';
import TradeJournal from './components/TradeJournal';
import Analytics from './components/Analytics';
import { DUMMY_TRADES } from './constants';
import { Sidebar } from './components/Sidebar';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Dashboard);
  const [trades, setTrades] = useState<Trade[]>(DUMMY_TRADES);

  const addTrade = (trade: Trade) => {
    setTrades(prevTrades => [...prevTrades, trade]);
    setCurrentPage(Page.Journal);
  };

  const renderPage = () => {
    switch (currentPage) {
      case Page.Dashboard:
        return <Dashboard trades={trades} />;
      case Page.NewTrade:
        return <NewTradeWizard onSaveTrade={addTrade} onCancel={() => setCurrentPage(Page.Dashboard)} />;
      case Page.Journal:
        return <TradeJournal trades={trades} />;
      case Page.Analytics:
        return <Analytics trades={trades} />;
      default:
        return <Dashboard trades={trades} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0D1117] text-gray-200 flex">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      <main className="flex-1 p-4 sm:p-8 overflow-auto">
        <div className="w-full max-w-6xl mx-auto">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}
