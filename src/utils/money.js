export function formatMoney(amountCents) {
  const isNegative = amountCents < 0;
  if (isNegative) {
    amountCents *= -1;
  }
  return `${isNegative ? "-" : ""}$${(amountCents / 100).toFixed(2)}`;
}
