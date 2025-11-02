
export const BASE_RATE_PER_LITER = 35; // Base rate for a standard fat percentage
export const STANDARD_FAT_PERCENTAGE = 4.0;
export const FAT_RATE_ADJUSTMENT_FACTOR = 5; // Amount to adjust rate per percentage point of fat

/**
 * Calculates the rate per liter of milk based on its fat percentage.
 * @param fatPercentage The percentage of fat in the milk.
 * @returns The calculated rate per liter.
 */
export const calculateRate = (fatPercentage: number): number => {
  const fatDifference = fatPercentage - STANDARD_FAT_PERCENTAGE;
  const rate = BASE_RATE_PER_LITER + fatDifference * FAT_RATE_ADJUSTMENT_FACTOR;
  // Ensure rate doesn't fall below a minimum value
  return Math.max(20, rate); 
};
