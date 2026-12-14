export interface EMIResult {
  monthlyEMI: number;
  totalInterest: number;
  totalPayment: number;
  principal: number;
}

export function calculateEMI(
  principal: number,
  annualRate: number,
  months: number
): EMIResult {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(months) ||
    principal <= 0 ||
    annualRate < 0 ||
    months <= 0 ||
    !Number.isInteger(months)
  ) {
    return {
      monthlyEMI: 0,
      totalInterest: 0,
      totalPayment: 0,
      principal: 0,
    };
  }

  const monthlyRate = annualRate / 1200;

  const monthlyEMI =
    monthlyRate === 0
      ? principal / months
      : (principal * monthlyRate) /
        -Math.expm1(-months * Math.log1p(monthlyRate));

  const totalPayment = monthlyEMI * months;

  return {
    monthlyEMI,
    totalInterest: Math.max(0, totalPayment - principal),
    totalPayment,
    principal,
  };
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}