import { SECONDS_PER_YEAR } from './math-utils';
export const annualSeconds = SECONDS_PER_YEAR;

export const DEFAULT_FEE_MULTIPLIER = 10_000;
export const DEFAULT_MAX_FEE = 100_000;

export function calcFee(amt: number, multiplier: number = DEFAULT_FEE_MULTIPLIER, maxFee: number = DEFAULT_MAX_FEE) {
    return Math.min(amt * multiplier, maxFee);
}
