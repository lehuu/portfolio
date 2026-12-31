interface Dated {
  startDate: Date;
  endDate?: Date;
}

// Entries without an end date are ongoing, so they count as the most recent
const endTime = (date?: Date) => date?.getTime() ?? Number.POSITIVE_INFINITY;

const compareDescending = (a: number, b: number) => {
  if (a === b) return 0;
  return a < b ? 1 : -1;
};

const byMostRecent = (a: Dated, b: Dated) =>
  compareDescending(endTime(a.endDate), endTime(b.endDate)) ||
  compareDescending(a.startDate.getTime(), b.startDate.getTime());

export default byMostRecent;
