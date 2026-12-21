import { describe, expect, it } from "vitest";
import { calculateEMI } from "@/lib/calculations/emi";

describe("EMI Calculator", () => {
  it("calculates monthly repayment correctly", () => {
    const result = calculateEMI(100000, 12, 12);

    expect(result.monthlyEMI).toBeCloseTo(8884.88, 0);
  });

  it("handles zero interest correctly", () => {
    const result = calculateEMI(120000, 0, 12);

    expect(result.monthlyEMI).toBe(10000);
    expect(result.totalInterest).toBe(0);
    expect(result.totalPayment).toBe(120000);
  });

  it("calculates total repayment correctly", () => {
    const result = calculateEMI(250000, 12, 24);

    expect(result.totalPayment).toBeCloseTo(
      result.monthlyEMI * 24,
      0
    );
  });

  it("calculates total interest correctly", () => {
    const result = calculateEMI(250000, 12, 24);

    expect(result.totalInterest).toBeCloseTo(
      result.totalPayment - 250000,
      0
    );
  });

  it("reduces monthly EMI for longer tenure", () => {
    const shortTerm = calculateEMI(250000, 12, 12);
    const longTerm = calculateEMI(250000, 12, 36);

    expect(longTerm.monthlyEMI).toBeLessThan(
      shortTerm.monthlyEMI
    );
  });

  it("increases EMI for higher interest rates", () => {
    const lowerRate = calculateEMI(250000, 10, 24);
    const higherRate = calculateEMI(250000, 18, 24);

    expect(higherRate.monthlyEMI).toBeGreaterThan(
      lowerRate.monthlyEMI
    );
  });
});