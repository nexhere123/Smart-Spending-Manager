import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluatePurchase, goalImpact } from "../src/finance.mjs";

const base = {balance:150000, essentialReserve:60000, savingsReserve:30000, daysUntilAllowance:5, purchase:35000};

test("FutureSight calculates daily discretionary budget and leaves input intact", () => {
  const input = Object.freeze({...base});
  const result = evaluatePurchase(input);
  assert.equal(result.decision, "allow");
  assert.equal(result.dailyBefore, 12000);
  assert.equal(result.dailyAfter, 5000);
  assert.equal(result.discretionaryAfter, 25000);
  assert.equal(input.balance, 150000);
});

test("Guardian warns when a purchase puts reserves at risk", () => {
  const result = evaluatePurchase({...base, purchase:70000});
  assert.equal(result.decision, "warn");
  assert.equal(result.protectedReserveShortfall, 10000);
});

test("Guardian always blocks insufficient wallet funds", () => {
  const result = evaluatePurchase({...base, purchase:150001});
  assert.equal(result.decision, "block");
  assert.equal(result.walletShortfall, 1);
});

test("Spending exactly the discretionary balance is allowed", () => {
  const result = evaluatePurchase({...base, purchase:60000});
  assert.equal(result.decision, "allow");
  assert.equal(result.dailyAfter, 0);
});

test("Validation rejects invalid amounts and horizons", () => {
  for (const patch of [{purchase:-1},{purchase:0},{purchase:1.2},{daysUntilAllowance:0},{balance:Infinity}]) {
    assert.throws(() => evaluatePurchase({...base, ...patch}), RangeError);
  }
});

test("Goal impact quantifies savings delay", () => {
  assert.deepEqual(goalImpact({target:500000,saved:320000,dailyContribution:10000,diverted:60000}),
    {daysBefore:18,daysAfter:24,delayDays:6});
});

test("Goal validation prevents diverting more than saved", () => {
  assert.throws(() => goalImpact({target:1000,saved:100,dailyContribution:10,diverted:101}), RangeError);
});
