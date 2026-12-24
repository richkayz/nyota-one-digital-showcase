import type { Price } from "@/config/site";

const formatter = new Intl.NumberFormat("en-US");

/** Text for a confirmed price, or null when the owner has not confirmed one. */
export function formatUgx(price: Price): string | null {
  return price.ugx === null ? null : `UGX ${formatter.format(price.ugx)}`;
}

export function formatUsd(price: Price): string | null {
  return price.usd === null ? null : `US$${formatter.format(price.usd)}`;
}
