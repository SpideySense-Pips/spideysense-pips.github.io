// ============================================================
// SPIDEYSENSE PIPS - PETER BRAIN FINAL v6.0
// Semi-auto analysis only. Trader approves. No guaranteed profit.
// RR: minimum 1:3, normal 1:6, Hunter 1:8, runner max 1:20
// Capital: 20% total basket protection, never per trade
// ============================================================

export const BOT_INFO = {
  name: "SpideySense Pips",
  brainName: "PETER",
  version: "6.0",
  mode: "SEMI_AUTO",
  autoTradingDefault: false,
  traderApprovalRequired: true,
  notifyOnlyAboveConfidence: 70,
  strongConfidence: 85,
  timezone: "Africa/Johannesburg",
  rule: "1 style + 1 playbook only, never mix strategies"
};

export const TRUST_POLICY = Object.freeze({
  noGuaranteedProfit: true,
  noGuaranteedWinRate: true,
  noFakeSignals: true,
  noRandomScores: true,
  noTradeWithoutData: true,
  noTradeOnStaleData: true,
  explainEveryDecision: true,
  traderApprovalRequired: true,
  autoTradingDefault: false,
  disclaimer: "PETER is analysis support only. Trading is risky. Past performance does not guarantee future results."
});

export const PLAYBOOK_LIBRARY_25 = [
  "SMC","ICT","Price Action","Breakout","Trend Following",
  "Mean Reversion","Scalping","Day Trading","Swing Trading","News Trading",
  "Session Based","Harmonic Patterns","Elliott Wave","Wyckoff","Order Flow",
  "Supply and Demand","Fibonacci","Pivot Points","Volatility Squeeze","Carry Trade",
  "Macro Bias","VWAP","Silver Bullet","RSI Divergence","Ichimoku","Heikin Ashi Momentum"
];

export const BUILD_FIRST_5 = [
  "SMC/ICT+SMT",
  "Silver Bullet",
  "VWAP",
  "RSI Divergence",
  "Supply and Demand"
];

export const PAIRS = {
  metals: ["XAUUSD","XAGUSD"],
  indices: ["US30","NAS100","SPX500","GER40","UK100"],
  majors: ["EURUSD","GBPUSD","USDJPY","USDCHF","USDCAD","AUDUSD","NZDUSD"],
  crosses: ["EURGBP","EURJPY","GBPJPY","AUDJPY","EURAUD","GBPAUD"],
  crypto: ["BTCUSD","ETHUSD"]
};

export const SMT_PAIRS = {
  XAUUSD: ["XAGUSD","DXY"],
  XAGUSD: ["XAUUSD"],
  EURUSD: ["GBPUSD","DXY"],
  GBPUSD: ["EURUSD","DXY"],
  USDJPY: ["EURJPY","GBPJPY"],
  US30: ["NAS100","SPX500"],
  NAS100: ["US30","SPX500"],
  SPX500: ["US30","NAS100"],
  AUDUSD: ["NZDUSD"],
  NZDUSD: ["AUDUSD"],
  BTCUSD: ["ETHUSD"]
};

export const CAPITAL_PROTECTION = {
  hardMaxTotalDrawdownPercent: 20,
  warningDrawdownPercent: 10,
  reduceRiskDrawdownPercent: 5,
  dailyStopPercent: 3,
  hunterDailyStopPercent: 2,
  weeklyStopPercent: 6,
  stopAfterLossesInRow: 3,
  scalpStopAfterLossesInRow: 2,
  maxRiskPerTradePercent: 1,
  maxRiskScalpPercent: 0.5,
  maxRiskHunterPercent: 0.5,
  maxRiskNewsPercent: 0.5,
  maxTotalOpenRiskPercent: 2,
  maxTotalOpenRiskHunterPercent: 1,
  maxCorrelatedRiskPercent: 1.5,
  minFreeMarginPercent: 30,
  marginSafetyMultiplier: 1.5,
  noMartingale: true,
  noGrid: true,
  noHedging: true,
  noAveragingLosingTrade: true,
  noIncreasingLotAfterLoss: true,
  neverForceMinimumLot: true,
  rule: "All open trades are one basket. 20% shared by all, never per trade."
};

export const PROFIT_LOSS_RULE = {
  maxLosingTradesTargetPercent: 40,
  minWinRateTargetPercent: 60,
  hunterWinRateTarget: "30-40%",
  minRiskReward: 3,
  normalTargetRR: [3,6],
  hunterTargetRR: [3,8],
  runnerMaxRR: 20,
  skipIfRRBelow3: true,
  rule: "Small loss, big win. If SL big and TP small, WAIT."
};

export const RR_RULE = {
  minRR: 3,
  normalTP1R: 3,
  normalTP2R: 6,
  hunterTP1R: 3,
  hunterTP2R: 8,
  runnerMaxR: 20,
  skipIfBelowMinRR: true,
  runnerOnlyAfter: [
    "TP1 1:3 partial closed",
    "SL breakeven or profit",
    "Structure aligned",
    "No opposite CHoCH",
    "Trail active",
    "Scale-in approved if adding"
  ]
};

export const ENTRY_SAFETY = {
  closedCandleOnly: true,
  noLiveCandleEntry: true,
  noFirstTouchEntry: true,
  noImpulseChase: true,
  impulseAtrMultiplier: 2,
  twoCandleConfirmation: true,
  requireBias: true,
  requireSweep: true,
  requireCHoCHorCISD: true,
  requireRetestPocket: true,
  requireTrigger: true,
  buyDiscountOnly: true,
  sellPremiumOnly: true,
  noEquilibriumEntry: true,
  freshZoneOnly: true,
  validOBNeedsSweep: true,
  validOBNeedsGap: true,
  newsBlockBeforeMinutes: 30,
  newsBlockAfterMinutes: 15,
  maxSpreadPointsNormal: 40,
  maxSpreadPointsNews: 300,
  maxSlippagePoints: 20
};

export const SL_SAFETY = {
  placeBeyondSweep: true,
  placeBeyondZone: true,
  neverMoveSLFurtherAway: true,
  moveToBreakevenAtR: 1,
  lockProfitBeforeScaleIn: true,
  exitOnOppositeCHoCH: true,
  exitOnOBBreak: true,
  maxSLAtrMultipleScalp: 1.2,
  maxSLAtrMultipleDay: 1.8,
  maxSLAtrMultipleSwing: 2.5,
  rule: "Wide SL means smaller lot. Lot below minimum means skip."
};

export const TP_SAFETY = {
  tp1R: 3,
  tp1ClosePercent: 50,
  tp2RNormal: 6,
  tp2RHunter: 8,
  runnerMaxR: 20,
  trailStartR: 3,
  atrPeriod: 14,
  atrTrailMultiplier: 1.5,
  hunterAtrTrailMultiplier: 2,
  tpMustBeAtLiquidity: true,
  reduceBeforeNews: true,
  reduceBeforeWeekend: true,
  fridayCloseHourSAST: 22
};

export const SESSIONS_SAST = {
  asia: { start:"02:00", end:"10:00", trade:false, purpose:"Build liquidity" },
  london: { start:"10:00", end:"13:00", trade:true },
  londonKillZone: { start:"10:00", end:"12:00", trade:true },
  newYork: { start:"15:00", end:"19:00", trade:true },
  newYorkKillZone: { start:"15:30", end:"17:30", trade:true },
  silverBulletAM: { start:"16:00", end:"17:00", trade:true },
  silverBulletPM: { start:"21:00", end:"22:00", trade:true },
  londonClose: { start:"18:00", end:"20:00", trade:false }
};

export const TRADE_STYLES = {
  SCALPING: {
    biasTF:"H1", structureTF:"M15", entryTF:["M5","M3","M1"],
    riskPercent:0.5, maxTradesPerDay:4, maxDailyLossPercent:2,
    minConfidence:75, minRR:3, tp1R:3, tp2R:6,
    playbooks:["SMC 5-Gate","Silver Bullet","Trap","Divergence+FVG","VWAP"],
    rules:["Kill zone only","M15 sweep/CHoCH","Pocket retest","Closed trigger","Tight SL","2 losses stop"]
  },
  DAY_TRADING: {
    biasTF:"H4/D1", structureTF:"H1/M15", entryTF:["M15","M5"],
    riskPercent:1, maxTradesPerDay:6, maxDailyLossPercent:3,
    minConfidence:70, minRR:3, tp1R:3, tp2R:6,
    playbooks:["SMC+SMT","Trap","ORB","Supply/Demand","Divergence+FVG","News Judas"],
    rules:["PO3 Asia/London/NY","5-Gate complete","SMT full risk no SMT half","Partial 1:3 runner 1:6"]
  },
  SWING_TRADING: {
    biasTF:"W1/D1", structureTF:"H4/H1", entryTF:["H1","M15"],
    riskPercent:1, maxTradesPerWeek:3, maxOpenPositions:2,
    maxDailyLossPercent:3, minConfidence:75, minRR:3, tp1R:3, tp2R:6, runnerMaxR:20,
    playbooks:["HTF SMC POI","HTF Supply/Demand","Trend Pullback","Breakout Retest","Macro Bias"],
    rules:["Weekly/daily bias aligned","HTF zone only","Wide SL smaller lot","Check swap/weekend"]
  },
  HUNTER: {
    biasTF:"W1/D1/H4", structureTF:"H1/M15", entryTF:["M5","M3","M1"],
    riskPercent:0.5, maxTradesPerDay:2, maxDailyLossPercent:2,
    minConfidence:85, minScore:7, minRR:3, tp1R:3, tp2R:8, runnerMaxR:20,
    separateFile:true, separateMagic:true, neverRunWithMainSameAccount:true,
    winRateTarget:"30-40%",
    rules:["SMT required","Kill zone required","Pocket required","CISD/CHoCH required","Expect 4-5 losses"]
  }
};

export const CONCEPTS = {
  liquidity:"Stops above highs and below lows",
  sweep:"Wick beyond liquidity, close back inside",
  inducement:"Small pool before real zone",
  judas:"Fake session move against bias",
  turtleSoup:"Breakout failure close back inside",
  sfp:"Swing failure pattern",
  bos:"Break of structure continuation",
  choch:"Change of character after sweep",
  mss:"Market structure shift displacement",
  cisd:"Early M1/M5 delivery flip",
  displacement:"Large body small wick",
  orderBlock:"Last opposite candle, sweep plus gap, fresh",
  breaker:"Failed OB flipped",
  mitigation:"Second touch zone weak/dead",
  fvg:"Fair value gap imbalance",
  ifvg:"Inverted FVG flipped",
  bpr:"Bullish and bearish FVG overlap",
  unicorn:"Breaker plus FVG overlap",
  ote:"62-79 percent retracement",
  premium:"Above 50 percent sell only",
  discount:"Below 50 percent buy only",
  equilibrium:"50 percent no entry",
  smt:"Correlated pair divergence",
  absorption:"Taps high tick volume no break arm score",
  exhaustion:"Weak push volume drop divergence arm score",
  cascade:"Multiple pools swept wait finish",
  vacuum:"Large gap candle wait 50 percent fill",
  deltaProxy:"Tick volume and close position proxy"
};

export const FIVE_GATE = {
  rule:"Bias, Sweep, CHoCH, Retest, Trigger. Fail 1 = WAIT",
  gate1:"Bias weekly open EMA structure PDH/PDL premium/discount DXY",
  gate2:"Sweep liquidity close back inside",
  gate3:"CHoCH/MSS/CISD displacement close",
  gate4:"Pocket OB/FVG/OTE retest correct premium/discount",
  gate5:"Closed trigger candle"
};

export const CONFIDENCE = {
  weights:{ bias:15, sweep:15, choch:15, zone:15, premiumDiscount:10, trigger:10, smt:10, killZone:5, newsClear:5 },
  penalties:{ againstBias:-25, noSweep:-20, noCHoCH:-20, equilibrium:-15, impulse:-15, newsSoon:-20, oppositeSMT:-10, mitigatedZone:-10, rrBelow3:-100 }
};

export const STRATEGIES = {
  MODE1_SMC:{ name:"SMC/ICT 5-Gate", risk:1, tp1R:3, tp2R:6, minConfidence:70 },
  MODE2_TRAP:{ name:"Trap/Judas/Turtle", risk:1, tp1R:3, tp2R:6, minConfidence:70 },
  MODE3_ORB:{ name:"Opening Range Breakout", risk:1, tp1R:3, tp2R:6, minConfidence:70 },
  MODE4_DIV_FVG:{ name:"RSI Divergence+FVG", risk:1, tp1R:3, tp2R:6, minConfidence:70 },
  MODE5_HUNTER:{ name:"Hunter SMC+SMT", risk:0.5, tp1R:3, tp2R:8, minConfidence:85 },
  MODE6_NEWS:{ name:"News Judas+Powell", risk:0.5, tp1R:3, tp2R:6, minConfidence:75 },
  MODE7_SILVER_BULLET:{ name:"Silver Bullet", risk:0.5, tp1R:3, tp2R:6, minConfidence:75 },
  MODE8_VWAP:{ name:"VWAP", risk:0.5, tp1R:3, tp2R:6, minConfidence:70 },
  MODE9_SUPPLY_DEMAND:{ name:"Supply and Demand", risk:1, tp1R:3, tp2R:6, minConfidence:70 }
};

export const SCALE_IN = {
  triggerProfitMultipleMin:1.5,
  triggerProfitMultipleMax:2.5,
  example:"R1000 balance, R1500-R2500 live profit, 16x0.01 add 6-10x0.01",
  addPercentMin:40,
  addPercentMax:60,
  reanalyse:true,
  minConfidence:70,
  mustBeHigherThanBefore:true,
  approvalRequired:true,
  expireMinutes:5,
  lockProfitFirst:true,
  basketProtectionAppliesToAll:true
};

export const DATA_QUALITY = Object.freeze({
  maxDataAgeSecondsScalp:60,
  maxDataAgeSecondsDay:300,
  maxDataAgeSecondsSwing:3600,
  requireTimestamp:true,
  requirePair:true,
  requireTimeframe:true,
  requireBidAsk:true,
  requireSpread:true,
  requireCandleClosed:true
});

export function round(n, d = 5) {
  const p = Math.pow(10, d);
  return Math.round(n * p) / p;
}

export function isFiniteNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

export function basketDrawdownPercent(cycleStartBalance, currentEquity) {
  if (!cycleStartBalance || cycleStartBalance <= 0) return 100;
  return round(((cycleStartBalance - currentEquity) / cycleStartBalance) * 100, 2);
}

export function totalOpenRiskPercent(balance, openTrades) {
  if (!balance || balance <= 0) return 100;
  const total = (openTrades || []).reduce((s,t) => s + Math.abs(t.riskMoney || 0), 0);
  return round((total / balance) * 100, 2);
}

export function checkBasketProtection(input) {
  const warnings = [];
  const drawdown = basketDrawdownPercent(input.cycleStartBalance, input.currentEquity);
  const openRisk = totalOpenRiskPercent(input.balance, input.openTrades || []);
  const maxOpenRisk = input.hunter ? 1 : 2;
  if (drawdown >= 20) warnings.push("EMERGENCY_20_PERCENT_CLOSE_ALL_LOCK_BOT");
  else if (drawdown >= 10) warnings.push("DRAWDOWN_10_REVIEW_ONLY");
  else if (drawdown >= 5) warnings.push("DRAWDOWN_5_CUT_RISK_HALF");
  if (input.dailyLossPercent >= (input.hunter ? 2 : 3)) warnings.push("DAILY_STOP_HIT");
  if (input.lossesInRow >= 3) warnings.push("THREE_LOSSES_STOP");
  if (openRisk > maxOpenRisk) warnings.push("TOTAL_BASKET_RISK_FULL");
  if (input.freeMarginPercent < 30) warnings.push("FREE_MARGIN_TOO_LOW");
  return { allowed:warnings.length===0, drawdownPercent:drawdown, totalOpenRiskPercent:openRisk, maxTotalOpenRiskPercent:maxOpenRisk, warnings };
}

export function calculateLot(input) {
  const riskMoney = input.balance * (input.riskPercent / 100);
  const slTicks = Math.abs(input.entry - input.stopLoss) / input.tickSize;
  const lossPerLot = slTicks * input.tickValue;
  if (lossPerLot <= 0) return { allowed:false, reason:"INVALID_SL", lot:0, riskMoney };
  let lot = Math.floor((riskMoney / lossPerLot) / input.lotStep) * input.lotStep;
  lot = round(lot, 2);
  if (lot < input.minLot) return { allowed:false, reason:"LOT_BELOW_MINIMUM_SKIP_NEVER_FORCE", lot:0, riskMoney };
  if (lot > input.maxLot) lot = input.maxLot;
  return { allowed:true, reason:"OK", lot, riskMoney:round(riskMoney,2) };
}

export function calculateSLTP(input) {
  const dir = input.direction === "BUY" ? 1 : -1;
  const buffer = input.buffer || 0;
  const stopLoss = input.direction === "BUY" ? input.sweepExtreme - buffer : input.sweepExtreme + buffer;
  const riskDistance = Math.abs(input.entry - stopLoss);
  if (riskDistance <= 0) return { allowed:false, reason:"INVALID_RISK_DISTANCE" };
  const tp1 = input.entry + dir * riskDistance * (input.tp1R || 3);
  const tp2 = input.entry + dir * riskDistance * (input.tp2R || 6);
  const runner = input.entry + dir * riskDistance * 20;
  const rrToTarget = input.targetLiquidity ? Math.abs(input.targetLiquidity - input.entry) / riskDistance : (input.tp1R || 3);
  return {
    allowed: rrToTarget >= 3,
    reason: rrToTarget >= 3 ? "RR_OK" : "RR_BELOW_1_TO_3_SKIP",
    entry: round(input.entry),
    stopLoss: round(stopLoss),
    riskDistance: round(riskDistance),
    tp1: round(tp1),
    tp2: round(tp2),
    runnerMax20R: round(runner),
    rrToTarget: round(rrToTarget,2)
  };
}

export function scoreSetup(s) {
  let score = 0;
  const reasons = [];
  const warnings = [];
  if (s.biasAligned) { score += 15; reasons.push("Bias aligned"); } else warnings.push("No bias alignment");
  if (s.sweep) { score += 15; reasons.push("Liquidity swept"); } else { score -= 20; warnings.push("No sweep"); }
  if (s.chochOrCisd) { score += 15; reasons.push("CHoCH/CISD confirmed"); } else { score -= 20; warnings.push("No CHoCH/CISD"); }
  if (s.zoneQuality) { score += 15; reasons.push("Pocket zone quality"); }
  if (s.premiumDiscountCorrect) { score += 10; reasons.push("Premium/discount correct"); }
  if (s.equilibrium) { score -= 15; warnings.push("Equilibrium entry"); }
  if (s.triggerClosed) { score += 10; reasons.push("Trigger closed"); } else warnings.push("Trigger not closed");
  if (s.smt) { score += 10; reasons.push("SMT confirmation"); }
  if (s.oppositeSMT) { score -= 10; warnings.push("Opposite SMT"); }
  if (s.killZone) { score += 5; reasons.push("Kill zone"); }
  if (s.newsClear) { score += 5; reasons.push("News clear"); } else { score -= 20; warnings.push("News danger"); }
  if (s.impulseChase) { score -= 15; warnings.push("Impulse chase"); }
  if (s.zoneMitigated) { score -= 10; warnings.push("Zone mitigated"); }
  if (s.rr < 3) { score -= 100; warnings.push("RR below 1:3"); }
  if (s.absorption) score += 2;
  if (s.exhaustion) score += 2;
  if (s.cascadeFinished) score += 2;
  if (s.deltaAgrees) score += 2;
  if (s.deltaDisagrees) warnings.push("Delta disagrees wait");
  score = Math.max(0, Math.min(100, score));
  return { confidence:score, reasons, warnings };
}

export function validateEntry(input) {
  const errors = [];
  if (!input.biasAligned) errors.push("NO_BIAS");
  if (!input.sweep) errors.push("NO_SWEEP");
  if (!input.chochOrCisd) errors.push("SWEEP_NO_CHOCH");
  if (!input.retestPocket) errors.push("NO_RETEST_POCKET");
  if (!input.triggerClosed) errors.push("NO_CLOSED_TRIGGER");
  if (input.liveCandle) errors.push("LIVE_CANDLE");
  if (input.impulseChase) errors.push("IMPULSE_CHASE");
  if (input.equilibrium) errors.push("EQUILIBRIUM");
  if (input.direction === "BUY" && !input.discount) errors.push("BUY_NOT_DISCOUNT");
  if (input.direction === "SELL" && !input.premium) errors.push("SELL_NOT_PREMIUM");
  if (input.zoneMitigated) errors.push("ZONE_MITIGATED");
  if (input.rr < 3) errors.push("RR_BELOW_1_TO_3");
  if (input.spreadPoints > input.maxSpreadPoints) errors.push("SPREAD_TOO_HIGH");
  if (!input.newsClear) errors.push("NEWS_DANGER");
  if (!input.sessionCorrect) errors.push("WRONG_SESSION");
  if (input.setupAgeMinutes > input.maxSetupAgeMinutes) errors.push("SETUP_STALE");
  return { allowed:errors.length===0, errors };
}

export function manageOpenTrade(trade) {
  const actions = [];
  if (trade.oppositeCHoCH) actions.push("EXIT_OPPOSITE_CHOCH");
  if (trade.obBroken) actions.push("EXIT_OB_BROKEN");
  if (trade.currentR >= 1 && !trade.breakevenDone) actions.push("MOVE_SL_TO_BREAKEVEN");
  if (trade.currentR >= 3 && !trade.partialDone) actions.push("CLOSE_50_PERCENT_AT_1_TO_3");
  if (trade.currentR >= 3) actions.push("TRAIL_RUNNER_ATR_OR_STRUCTURE");
  if (trade.currentR >= 6) actions.push("PROTECT_RUNNER_TOWARD_1_TO_8_OR_1_TO_20");
  if (trade.newsSoon) actions.push("REDUCE_BEFORE_NEWS");
  if (trade.fridayLate) actions.push("REDUCE_OR_CLOSE_WEEKEND");
  return actions;
}

export function checkScaleIn(input) {
  const multiple = input.liveProfit / input.balance;
  const allowed = multiple >= 1.5 && multiple <= 2.5 && input.confidence >= 70 &&
    input.confidence > input.previousConfidence && input.traderApproved && input.profitLocked;
  return {
    allowed,
    profitMultiple: round(multiple,2),
    addLotsMin: round(input.originalLots * 0.4,2),
    addLotsMax: round(input.originalLots * 0.6,2),
    reason: allowed ? "SCALE_IN_APPROVED" : "NO_ADD_HOLD_PARTIAL_OR_TRAIL"
  };
}

export function validateMarketData(market, style = "DAY_TRADING") {
  const errors = [];
  const maxAge = style === "SCALPING" ? 60 : style === "SWING_TRADING" ? 3600 : 300;
  if (!market) errors.push("NO_MARKET_DATA");
  if (!market?.pair) errors.push("NO_PAIR");
  if (!market?.timeframe) errors.push("NO_TIMEFRAME");
  if (!isFiniteNumber(market?.bid) || market.bid <= 0) errors.push("INVALID_BID");
  if (!isFiniteNumber(market?.ask) || market.ask <= 0) errors.push("INVALID_ASK");
  if (market?.ask < market?.bid) errors.push("ASK_BELOW_BID_DATA_ERROR");
  if (!isFiniteNumber(market?.spreadPoints)) errors.push("NO_SPREAD_DATA");
  if (!market?.timestamp) errors.push("NO_TIMESTAMP");
  if (market?.timestamp) {
    const age = (Date.now() - new Date(market.timestamp).getTime()) / 1000;
    if (!Number.isFinite(age) || age > maxAge) errors.push("STALE_DATA_WAIT");
  }
  if (!market?.lastCandleClosed) errors.push("LAST_CANDLE_NOT_CLOSED");
  return { allowed:errors.length===0, errors };
}

export function validateAccountData(account) {
  const errors = [];
  if (!isFiniteNumber(account?.balance) || account.balance <= 0) errors.push("INVALID_BALANCE");
  if (!isFiniteNumber(account?.currentEquity) || account.currentEquity <= 0) errors.push("INVALID_EQUITY");
  if (!isFiniteNumber(account?.cycleStartBalance) || account.cycleStartBalance <= 0) errors.push("INVALID_CYCLE_START_BALANCE");
  if (!Array.isArray(account?.openTrades)) errors.push("OPEN_TRADES_MUST_BE_ARRAY");
  return { allowed:errors.length===0, errors };
}

export function analyseSetup(input) {
  const basket = checkBasketProtection(input.account);
  const sltp = calculateSLTP(input.trade);
  const scored = scoreSetup({ ...input.signals, rr:sltp.rrToTarget || 0 });
  const entryCheck = validateEntry({
    ...input.signals,
    direction:input.trade.direction,
    rr:sltp.rrToTarget || 0,
    spreadPoints:input.market.spreadPoints,
    maxSpreadPoints:input.market.maxSpreadPoints || 40,
    newsClear:input.signals.newsClear,
    sessionCorrect:input.signals.killZone,
    setupAgeMinutes:input.signals.setupAgeMinutes || 0,
    maxSetupAgeMinutes:input.signals.maxSetupAgeMinutes || 240
  });
  const lot = sltp.allowed ? calculateLot({
    balance:input.account.balance,
    riskPercent:input.trade.riskPercent,
    entry:sltp.entry,
    stopLoss:sltp.stopLoss,
    tickSize:input.market.tickSize,
    tickValue:input.market.tickValue,
    minLot:input.market.minLot,
    maxLot:input.market.maxLot,
    lotStep:input.market.lotStep
  }) : { allowed:false, reason:sltp.reason, lot:0 };
  const allowed = basket.allowed && sltp.allowed && entryCheck.allowed && lot.allowed &&
    scored.confidence >= (input.trade.minConfidence || 70);
  return {
    pair:input.trade.pair,
    playbook:input.trade.playbook,
    style:input.trade.style,
    direction:allowed ? input.trade.direction : "WAIT",
    confidence:scored.confidence,
    entry:sltp.entry || null,
    stopLoss:sltp.stopLoss || null,
    tp1:sltp.tp1 || null,
    tp2:sltp.tp2 || null,
    runnerMax20R:sltp.runnerMax20R || null,
    rr:sltp.rrToTarget || 0,
    lot:lot.lot || 0,
    riskMoney:lot.riskMoney || 0,
    basket,
    reasons:scored.reasons,
    warnings:[...scored.warnings,...entryCheck.errors,...basket.warnings,lot.allowed?"":lot.reason].filter(Boolean),
    nextAction:allowed ? "NOTIFY_TRADER_FOR_APPROVAL" : "WAIT_OR_SKIP_PAIR"
  };
}

export function createAuditLog(result, input) {
  return {
    id:`PETER-${Date.now()}`,
    timeSAST:new Date().toLocaleString("en-ZA",{ timeZone:"Africa/Johannesburg" }),
    pair:result.pair,
    playbook:result.playbook,
    style:result.style,
    direction:result.direction,
    confidence:result.confidence,
    entry:result.entry,
    stopLoss:result.stopLoss,
    tp1:result.tp1,
    tp2:result.tp2,
    runnerMax20R:result.runnerMax20R,
    rr:result.rr,
    lot:result.lot,
    riskMoney:result.riskMoney,
    basketDrawdownPercent:result.basket?.drawdownPercent,
    totalOpenRiskPercent:result.basket?.totalOpenRiskPercent,
    reasons:result.reasons,
    warnings:result.warnings,
    traderDecision:"PENDING",
    dataTimestamp:input.market?.timestamp || null,
    disclaimer:TRUST_POLICY.disclaimer
  };
}

export function analyseSetupProfessional(input) {
  const marketCheck = validateMarketData(input.market, input.trade?.style);
  const accountCheck = validateAccountData(input.account);
  if (!marketCheck.allowed || !accountCheck.allowed) {
    const result = {
      pair:input.trade?.pair || "UNKNOWN",
      playbook:input.trade?.playbook || "UNKNOWN",
      style:input.trade?.style || "UNKNOWN",
      direction:"WAIT",
      confidence:0,
      entry:null, stopLoss:null, tp1:null, tp2:null, runnerMax20R:null,
      rr:0, lot:0, riskMoney:0, basket:null,
      reasons:[],
      warnings:[...marketCheck.errors,...accountCheck.errors],
      nextAction:"WAIT_FOR_VALID_FRESH_DATA"
    };
    return { ...result, auditLog:createAuditLog(result,input) };
  }
  const result = analyseSetup(input);
  return {
    ...result,
    trust:{ dataFresh:true, explained:true, traderApprovalRequired:true, autoTrading:false, disclaimer:TRUST_POLICY.disclaimer },
    auditLog:createAuditLog(result,input)
  };
}

export function journalTradeResult(journal, auditId, outcome) {
  return journal.map(item => item.id === auditId ? {
    ...item,
    traderDecision:outcome.traderDecision,
    resultR:outcome.resultR,
    profitLoss:outcome.profitLoss,
    closedAtSAST:new Date().toLocaleString("en-ZA",{ timeZone:"Africa/Johannesburg" }),
    lesson:outcome.lesson || ""
  } : item);
}

export function performanceReport(journal) {
  const closed = journal.filter(x => isFiniteNumber(x.resultR));
  const wins = closed.filter(x => x.resultR > 0);
  const losses = closed.filter(x => x.resultR < 0);
  const totalR = closed.reduce((s,x) => s + x.resultR, 0);
  return {
    trades:closed.length,
    wins:wins.length,
    losses:losses.length,
    winRatePercent:closed.length ? round(wins.length/closed.length*100,2) : 0,
    losingTradesPercent:closed.length ? round(losses.length/closed.length*100,2) : 0,
    totalR:round(totalR,2),
    averageR:closed.length ? round(totalR/closed.length,2) : 0,
    note:"Measured from journal only, never promised."
  };
}

export function rankPairs(results) {
  return [...results].sort((a,b) => b.confidence - a.confidence).slice(0,5);
}

export const SCREENSHOT_OUTPUT = {
  fields:["pair","playbook","style","direction","confidence","bias","sweep","choch","zone","trigger","entry","stopLoss","tp1","tp2","runnerMax20R","rr","lot","basketRisk","reasons","warnings","invalidation","nextAction"],
  rule:"WAIT if trigger not closed, RR below 3, basket full, stale data, or confidence low"
};

export const NOTIFICATIONS = {
  channels:["Telegram","Netlify Dashboard","Push"],
  approvalButtons:["APPROVE","REJECT"],
  expireMinutes:5,
  template:"PETER: {pair} {direction} | {playbook} | {confidence}% | Entry {entry} SL {sl} TP1 {tp1} TP2 {tp2} Runner {runner} RR {rr}"
};

export const PROFESSIONAL_TESTS = [
  { name:"Reject stale data", expect:"WAIT" },
  { name:"Reject RR below 1:3", expect:"WAIT" },
  { name:"Reject basket risk over 2 percent", expect:"WAIT" },
  { name:"Reject lot below minimum", expect:"WAIT" },
  { name:"Reject no sweep or no CHoCH", expect:"WAIT" },
  { name:"All gates pass", expect:"NOTIFY_TRADER_FOR_APPROVAL" }
];

export default {
  BOT_INFO, TRUST_POLICY, PLAYBOOK_LIBRARY_25, BUILD_FIRST_5, PAIRS, SMT_PAIRS,
  CAPITAL_PROTECTION, PROFIT_LOSS_RULE, RR_RULE, ENTRY_SAFETY, SL_SAFETY, TP_SAFETY,
  SESSIONS_SAST, TRADE_STYLES, CONCEPTS, FIVE_GATE, CONFIDENCE, STRATEGIES, SCALE_IN,
  DATA_QUALITY, SCREENSHOT_OUTPUT, NOTIFICATIONS, PROFESSIONAL_TESTS,
  round, isFiniteNumber, basketDrawdownPercent, totalOpenRiskPercent,
  checkBasketProtection, calculateLot, calculateSLTP, scoreSetup, validateEntry,
  manageOpenTrade, checkScaleIn, validateMarketData, validateAccountData,
  analyseSetup, createAuditLog, analyseSetupProfessional,
  journalTradeResult, performanceReport, rankPairs
};
