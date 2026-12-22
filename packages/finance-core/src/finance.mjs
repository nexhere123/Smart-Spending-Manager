/** Pure planning functions. All monetary inputs and outputs use integer paise. */
function nonnegativeInteger(name, value) {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError(name + " must be a nonnegative safe integer");
  }
}

export function evaluatePurchase({
  balance,
  essentialReserve = 0,
  savingsReserve = 0,
  daysUntilAllowance,
  purchase
}) {
  for (const [name, value] of Object.entries({
    balance, essentialReserve, savingsReserve, daysUntilAllowance, purchase
  })) nonnegativeInteger(name, value);
  if (daysUntilAllowance === 0 || purchase === 0) {
    throw new RangeError("daysUntilAllowance and purchase must be positive");
  }
  if (!Number.isSafeInteger(essentialReserve + savingsReserve)) {
    throw new RangeError("Total reserves exceed safe integer range");
  }
  const reserve = essentialReserve + savingsReserve;
  const discretionary = Math.max(0, balance - reserve);
  const remaining = Math.max(0, discretionary - purchase);
  const shortfall = Math.max(0, reserve - balance + purchase);
  const walletShortfall = Math.max(0, purchase - balance);
  if (!Number.isSafeInteger(shortfall)) throw new RangeError("Projection exceeds safe integer range");
  const decision = walletShortfall > 0 ? "block"
    : shortfall > 0 ? "warn" : "allow";
  const reason = decision === "block" ? "INSUFFICIENT_WALLET_FUNDS"
    : decision === "warn" ? "PROTECTED_RESERVE_AT_RISK" : "WITHIN_DISCRETIONARY_BUDGET";
  return {
    decision,
    reason,
    remainingWallet: Math.max(0, balance - purchase),
    discretionaryBefore: discretionary,
    discretionaryAfter: remaining,
    dailyBefore: Math.floor(discretionary / daysUntilAllowance),
    dailyAfter: Math.floor(remaining / daysUntilAllowance),
    protectedReserveShortfall: shortfall,
    walletShortfall
  };
}

/** Compare saving timelines if an amount is diverted from existing savings. */
export function goalImpact({ target, saved, dailyContribution, diverted = 0 }) {
  for (const [name, value] of Object.entries({target, saved, dailyContribution, diverted})) {
    nonnegativeInteger(name, value);
  }
  if (target === 0 || dailyContribution === 0 || diverted > saved) {
    throw new RangeError("Invalid goal or diverted savings");
  }
  const before = Math.ceil(Math.max(0, target - saved) / dailyContribution);
  const after = Math.ceil(Math.max(0, target - (saved - diverted)) / dailyContribution);
  return { daysBefore: before, daysAfter: after, delayDays: after - before };
}
