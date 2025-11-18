
import React, { useState, useMemo } from 'react';
import { Trade, TradeSetup, DailyBias, TradeDirection, Checklist, ValidationChecklist, RiskManagement, TradeSession, TradeResult, ExitReason } from '../types';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Toggle } from './ui/Toggle';
import { Input } from './ui/Input';

type Step = 'setup' | 'risk' | 'validation' | 'entry' | 'review';

const STEPS: { id: Step; title: string }[] = [
    { id: 'setup', title: 'Plan d\'Exécution' },
    { id: 'risk', title: 'Risk Management' },
    { id: 'validation', title: 'Final Validation' },
    { id: 'entry', title: 'Trade Entry' },
];

interface NewTradeWizardProps {
  onSaveTrade: (trade: Trade) => void;
  onCancel: () => void;
}

const NewTradeWizard: React.FC<NewTradeWizardProps> = ({ onSaveTrade, onCancel }) => {
  const [step, setStep] = useState<Step>('setup');
  const [tradeData, setTradeData] = useState<Partial<Trade>>({
    checklist: { liquidityGrab: false, bos: false, premiumDiscount: false, poi: false, confirmationCandle: false, session: false },
    validation: { isTrending: false, noMajorNews: false, alignedWithBias: false, logicalSL: false },
    risk: { accountSize: 10000, riskPercentage: 1, entryPrice: 0, stopLossPrice: 0, riskAmount: 0, lotSize: 0, rrRatio: 0 }
  });

  const handleNext = () => {
    switch (step) {
      case 'setup': setStep('risk'); break;
      case 'risk': setStep('validation'); break;
      case 'validation': setStep('entry'); break;
      case 'entry': handleSave(); break;
    }
  };

  const handleBack = () => {
     switch (step) {
      case 'risk': setStep('setup'); break;
      case 'validation': setStep('risk'); break;
      case 'entry': setStep('validation'); break;
      default: onCancel(); break;
    }
  }

  const handleSave = () => {
    const finalTrade: Trade = {
      id: new Date().toISOString(),
      date: new Date(),
      asset: tradeData.asset || 'N/A',
      setup: tradeData.setup || TradeSetup.OrderBlock,
      direction: tradeData.direction || TradeDirection.Buy,
      dailyBias: tradeData.dailyBias || DailyBias.Neutral,
      entryReason: tradeData.entryReason || '',
      checklist: tradeData.checklist!,
      validation: tradeData.validation!,
      risk: tradeData.risk!,
      entryPrice: tradeData.entryPrice || 0,
      stopLoss: tradeData.stopLoss || 0,
      takeProfit: tradeData.takeProfit || 0,
      session: tradeData.session || TradeSession.London,
      result: TradeResult.Win, // Defaulting for demo
      disciplineScore: 10, // Defaulting for demo
    };
    onSaveTrade(finalTrade);
  };
  
  const isSetupValid = useMemo(() => {
    if (!tradeData.setup || !tradeData.dailyBias || !tradeData.direction) return false;
    return Object.values(tradeData.checklist || {}).every(v => v === true);
  }, [tradeData.setup, tradeData.dailyBias, tradeData.direction, tradeData.checklist]);
  
  const isRiskValid = useMemo(() => {
    const risk = tradeData.risk;
    return risk && risk.accountSize > 0 && risk.riskPercentage > 0 && risk.entryPrice > 0 && risk.stopLossPrice > 0;
  }, [tradeData.risk]);
  
  const isValidationValid = useMemo(() => {
      return Object.values(tradeData.validation || {}).every(v => v === true);
  }, [tradeData.validation]);

  const renderStep = () => {
    switch (step) {
      case 'setup':
        return <SetupStep data={tradeData} setData={setTradeData} onNext={handleNext} isValid={isSetupValid} />;
      case 'risk':
        return <RiskStep data={tradeData} setData={setTradeData} onNext={handleNext} isValid={isRiskValid} />;
      case 'validation':
        return <ValidationStep data={tradeData} setData={setTradeData} onNext={handleNext} isValid={isValidationValid} />;
      case 'entry':
        return <EntryStep data={tradeData} setData={setTradeData} onSave={handleSave} />;
    }
  };

  const currentStepIndex = STEPS.findIndex(s => s.id === step);

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-2">{STEPS[currentStepIndex]?.title}</h1>
      <p className="text-gray-400 mb-6">Follow the steps to ensure a disciplined trade entry.</p>

      {/* Progress Bar */}
      <div className="flex items-center mb-8">
        {STEPS.map((s, index) => (
          <React.Fragment key={s.id}>
            <div className="flex flex-col items-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${index <= currentStepIndex ? 'bg-cyan-500' : 'bg-gray-700 border-2 border-gray-600'}`}>
                <span className="text-white font-bold">{index + 1}</span>
              </div>
            </div>
            {index < STEPS.length - 1 && (
              <div className={`flex-1 h-1 transition-all duration-300 ${index < currentStepIndex ? 'bg-cyan-500' : 'bg-gray-600'}`}></div>
            )}
          </React.Fragment>
        ))}
      </div>

      <Card className="bg-[#0D1117] border-2 border-cyan-500/20 shadow-[0_0_30px_rgba(0,169,192,0.1)]">
        {renderStep()}
      </Card>
      <div className="flex justify-between mt-6">
        <Button onClick={step === 'setup' ? onCancel : handleBack} variant="secondary">
          {step === 'setup' ? 'Cancel' : 'Back'}
        </Button>
      </div>
    </div>
  );
};

// --- STEP COMPONENTS ---

type StepComponentProps = {
  data: Partial<Trade>;
  setData: React.Dispatch<React.SetStateAction<Partial<Trade>>>;
  onNext?: () => void;
  isValid?: boolean;
  onSave?: () => void;
};

const SetupStep: React.FC<StepComponentProps> = ({ data, setData, onNext, isValid }) => {
    const setChecklist = (key: keyof Checklist, value: boolean) => {
        setData({ ...data, checklist: { ...data.checklist, [key]: value } });
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Daily Bias</label>
                    <div className="flex space-x-2">
                        {Object.values(DailyBias).map(bias => (
                            <button key={bias} onClick={() => setData({...data, dailyBias: bias, direction: bias === DailyBias.Bullish ? TradeDirection.Buy : (bias === DailyBias.Bearish ? TradeDirection.Sell : undefined)})} 
                                    className={`flex-1 p-3 rounded-lg border-2 transition-all ${data.dailyBias === bias ? 'border-cyan-400 bg-cyan-500/20 shadow-[0_0_10px_rgba(0,169,192,0.5)]' : 'border-gray-600'}`}>
                                {bias}
                            </button>
                        ))}
                    </div>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Setup Selection</label>
                    <select value={data.setup || ''} onChange={e => setData({...data, setup: e.target.value as TradeSetup})} 
                            className="w-full bg-[#0D1117] border-2 border-cyan-500/30 rounded-lg p-3 text-gray-200">
                        <option value="" disabled>Select a setup</option>
                        {Object.values(TradeSetup).map(setup => <option key={setup} value={setup}>{setup}</option>)}
                    </select>
                </div>
            </div>

            <div>
                <h3 className="text-lg font-semibold text-white mb-2">Technical Checklist</h3>
                <div className="divide-y divide-gray-700/50">
                    <Toggle label="Liquidity Grab confirmed?" checked={data.checklist.liquidityGrab} onChange={v => setChecklist('liquidityGrab', v)} variant="yesno" />
                    <Toggle label="BOS confirmed?" checked={data.checklist.bos} onChange={v => setChecklist('bos', v)} variant="yesno" />
                    <Toggle label="Price in reached POI?" checked={data.checklist.poi} onChange={v => setChecklist('poi', v)} variant="yesno" />
                    <Toggle label="Price in Premium/Discount?" checked={data.checklist.premiumDiscount} onChange={v => setChecklist('premiumDiscount', v)} variant="yesno" />
                    <Toggle label="Confirmation candle?" checked={data.checklist.confirmationCandle} onChange={v => setChecklist('confirmationCandle', v)} variant="yesno" />
                    <Toggle label="Trade session suitable?" checked={data.checklist.session} onChange={v => setChecklist('session', v)} variant="yesno" />
                </div>
            </div>
            
            <Input label="Enter your trade reason..." value={data.entryReason || ''} onChange={(e) => setData({...data, entryReason: e.target.value})} />

            <Button onClick={onNext} disabled={!isValid}>Validate Execution Conditions</Button>
        </div>
    );
};

const RiskStep: React.FC<StepComponentProps> = ({ data, setData, onNext, isValid }) => {
    const setRisk = (key: keyof RiskManagement, value: number) => {
        setData({ ...data, risk: { ...data.risk, [key]: value } });
    };

    React.useEffect(() => {
        const { accountSize, riskPercentage, entryPrice, stopLossPrice } = data.risk;
        if (accountSize > 0 && riskPercentage > 0 && entryPrice > 0 && stopLossPrice > 0) {
            const riskAmount = accountSize * (riskPercentage / 100);
            const pipsDistance = Math.abs(entryPrice - stopLossPrice);
            const lotSize = pipsDistance > 0 ? riskAmount / (pipsDistance * 10) : 0; // Simplified lot size for forex
            // Assume TP is 3x SL distance for RR calculation
            const rrRatio = 3;
            setData({ ...data, risk: { ...data.risk, riskAmount, lotSize: parseFloat(lotSize.toFixed(2)), rrRatio } });
        }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [data.risk.accountSize, data.risk.riskPercentage, data.risk.entryPrice, data.risk.stopLossPrice]);

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-center">Account Management</h2>
            <div className="space-y-4">
                <Input label="Account Size ($)" type="number" value={data.risk.accountSize} onChange={e => setRisk('accountSize', parseFloat(e.target.value))} />
                <Input label="Risk Percentage (%)" type="number" value={data.risk.riskPercentage} onChange={e => setRisk('riskPercentage', parseFloat(e.target.value))} />
                <Input label="Entry Price" type="number" step="0.00001" value={data.risk.entryPrice} onChange={e => setRisk('entryPrice', parseFloat(e.target.value))} />
                <Input label="Stop Loss Price" type="number" step="0.00001" value={data.risk.stopLossPrice} onChange={e => setRisk('stopLossPrice', parseFloat(e.target.value))} />
            </div>
            <Card className="text-center bg-cyan-500/10 border-cyan-500/50">
                <p>Risk Amount: <span className="font-bold text-white">${data.risk.riskAmount?.toFixed(2)}</span></p>
                <p>Lot Size: <span className="font-bold text-white">{data.risk.lotSize?.toFixed(2)}</span></p>
                <p>RR Ratio: <span className="font-bold text-white">1:{data.risk.rrRatio?.toFixed(1)}</span></p>
            </Card>
            <Button onClick={onNext} disabled={!isValid}>Apply Risk</Button>
        </div>
    );
};

const ValidationStep: React.FC<StepComponentProps> = ({ data, setData, onNext, isValid }) => {
    const setValidation = (key: keyof ValidationChecklist, value: boolean) => {
        setData({ ...data, validation: { ...data.validation, [key]: value } });
    };

    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-center">Final Validation</h2>
            <div className="divide-y divide-gray-700/50">
                <Toggle label="Market trending?" checked={data.validation.isTrending} onChange={v => setValidation('isTrending', v)} variant="yesno" />
                <Toggle label="No major news incoming?" checked={data.validation.noMajorNews} onChange={v => setValidation('noMajorNews', v)} variant="yesno" />
                <Toggle label="Trade aligned with daily bias?" checked={data.validation.alignedWithBias} onChange={v => setValidation('alignedWithBias', v)} variant="yesno" />
                <Toggle label="SL placed logically?" checked={data.validation.logicalSL} onChange={v => setValidation('logicalSL', v)} variant="yesno" />
            </div>
            {!isValid && (
                <div className="p-4 text-center bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 font-bold">
                    Trade blocked: Conditions not met.
                </div>
            )}
            <Button onClick={onNext} disabled={!isValid}>Authorize Trade</Button>
        </div>
    );
};

const EntryStep: React.FC<StepComponentProps> = ({ data, setData, onSave }) => {
    const [imagePreview, setImagePreview] = useState<string | null>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const result = event.target?.result as string;
                setImagePreview(result);
                setData({ ...data, chartImage: result });
            };
            reader.readAsDataURL(e.target.files[0]);
        }
    };
    
    return (
        <div className="space-y-6">
            <h2 className="text-xl font-bold text-center">Trade Entry - Smart Execution Assistant</h2>
            <div className="space-y-4">
                 <Input label="Entry Price" type="number" step="any" value={data.entryPrice || data.risk.entryPrice} onChange={e => setData({...data, entryPrice: parseFloat(e.target.value)})} />
                 <Input label="Stop Loss" type="number" step="any" value={data.stopLoss || data.risk.stopLossPrice} onChange={e => setData({...data, stopLoss: parseFloat(e.target.value)})} />
                 <Input label="Take Profit" type="number" step="any" value={data.takeProfit || ''} onChange={e => setData({...data, takeProfit: parseFloat(e.target.value)})} />
                 <Input label="Asset (e.g. GOLD, BTC, EURUSD...)" value={data.asset || ''} onChange={e => setData({...data, asset: e.target.value})} />
                 <select value={data.session || ''} onChange={e => setData({...data, session: e.target.value as TradeSession})} 
                            className="w-full bg-[#0D1117] border-2 border-cyan-500/30 rounded-lg p-3 text-gray-200">
                        <option value="" disabled>Select Session</option>
                        {Object.values(TradeSession).map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Upload Chart Screenshot</label>
                <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-cyan-500/30 border-dashed rounded-md">
                    <div className="space-y-1 text-center">
                        {imagePreview ? (
                            <img src={imagePreview} alt="Chart preview" className="max-h-48 mx-auto" />
                        ) : (
                             <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true">
                                <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                             </svg>
                        )}
                        <div className="flex text-sm text-gray-600">
                            <label htmlFor="file-upload" className="relative cursor-pointer bg-transparent rounded-md font-medium text-cyan-400 hover:text-cyan-500 focus-within:outline-none">
                                <span>Upload a file</span>
                                <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleImageUpload} accept="image/*" />
                            </label>
                            <p className="pl-1 text-gray-400">or drag and drop</p>
                        </div>
                        <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
                    </div>
                </div>
            </div>
            <Button onClick={onSave}>Save Trade</Button>
        </div>
    );
}

export default NewTradeWizard;
