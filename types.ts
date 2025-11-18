
export enum Page {
  Dashboard,
  NewTrade,
  Journal,
  Analytics,
}

export enum TradeSetup {
  Breaker = "Breaker",
  BOS_Retest = "BOS + Retest",
  OrderBlock = "Order Block",
  FVG = "FVG",
  LiquidityGrab = "Liquidity Grab",
  ICT_ATM = "ICT ATM",
}

export enum TradeDirection {
  Buy = "Buy",
  Sell = "Sell",
}

export enum DailyBias {
  Bullish = "Bullish",
  Bearish = "Bearish",
  Neutral = "Neutral",
}

export enum TradeResult {
  Win = "Win",
  Loss = "Loss",
  BreakEven = "Break-Even",
}

export enum ExitReason {
  FollowedPlan = "Followed Plan",
  EarlyEntry = "Early Entry",
  EarlyExit = "Early Exit",
  SLTooTight = "SL Too Tight",
  WrongBias = "Wrong Bias",
  PsychologicalError = "Psychological Error",
  Overtrading = "Overtrading",
  IgnoredRR = "Ignored RR",
}

export enum TradeSession {
    London = "London",
    NewYork = "New York",
    Asia = "Asia",
}

export interface Checklist {
  liquidityGrab: boolean;
  bos: boolean;
  premiumDiscount: boolean;
  poi: boolean;
  confirmationCandle: boolean;
  session: boolean;
}

export interface ValidationChecklist {
    isTrending: boolean;
    noMajorNews: boolean;
    alignedWithBias: boolean;
    logicalSL: boolean;
}

export interface RiskManagement {
    accountSize: number;
    riskPercentage: number;
    entryPrice: number;
    stopLossPrice: number;
    riskAmount: number;
    lotSize: number;
    rrRatio: number;
}

export interface Trade {
  id: string;
  date: Date;
  asset: string;
  setup: TradeSetup;
  direction: TradeDirection;
  dailyBias: DailyBias;
  entryReason: string;
  checklist: Checklist;
  risk: RiskManagement;
  validation: ValidationChecklist;
  entryPrice: number;
  stopLoss: number;
  takeProfit: number;
  session: TradeSession;
  chartImage?: string;
  result?: TradeResult;
  exitReason?: ExitReason[];
  disciplineScore?: number;
}
