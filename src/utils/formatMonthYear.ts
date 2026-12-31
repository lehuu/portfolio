const formatter = new Intl.DateTimeFormat('en', {
  month: 'long',
  year: 'numeric',
  // Frontmatter dates are parsed as UTC midnight
  timeZone: 'UTC',
});

const formatMonthYear = (date: Date) => formatter.format(date);

export default formatMonthYear;
