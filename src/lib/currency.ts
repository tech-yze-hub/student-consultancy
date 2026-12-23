import { siteConfig } from "@/config/site";
import type { CurrencyCode } from "@/types/common";

export function convertFromEur(amount: number, to: CurrencyCode): number {
  return to === "BDT" ? amount * siteConfig.demoExchangeRate.BDT_PER_EUR : amount;
}

export function formatMoney(amountInEur: number, currency: CurrencyCode = "EUR"): string {
  const value = Math.round(convertFromEur(amountInEur, currency)).toLocaleString("en-US");
  return currency === "BDT" ? `BDT ${value}` : `€${value}`;
}
