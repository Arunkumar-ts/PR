export const calculateDays = (from: Date | null, to: Date | null): number => {
  if (from && to) {
    const startDate = new Date(Math.min(from.getTime(), to.getTime()));
    const endDate = new Date(Math.max(from.getTime(), to.getTime()));
    const diffTime = endDate.getTime() - startDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1; // inclusive
    return diffDays;
  }
  return 0;
};