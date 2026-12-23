// Christmas 2026 hours. HolidayHours.astro shows them and removes them in the
// browser from LAST_DAY + 1. Location slugs as on the locations page.
export const LAST_DAY = "2027-01-03";
const open = [
  ["22, 23, 26, 28, 29, 30 Dec", "9am-4pm"],
  ["24 Dec", "9am-2pm"],
  ["25, 31 Dec, 1 Jan", "Closed"],
  ["27 Dec, 3 Jan", "8am-4pm"],
  ["2 Jan", "9am-4pm"],
];
export const HOLIDAY_ROWS: Record<string, string[][]> = {
  reading: [["Closed until 2 January", ""]],
  beaconsfield: open,
  datchet: open,
};

const day = (from: string, opens: string, closes: string, to = from) => ({
  "@type": "OpeningHoursSpecification", validFrom: from, validThrough: to, opens, closes,
});
const shut = (from: string, to: string) => day(from, "00:00", "00:00", to); // schema.org: closed
const openSchema = [
  day("2026-12-22", "09:00", "16:00", "2026-12-23"),
  day("2026-12-24", "09:00", "14:00"),
  shut("2026-12-25", "2026-12-25"),
  day("2026-12-26", "09:00", "16:00"),
  day("2026-12-27", "08:00", "16:00"),
  day("2026-12-28", "09:00", "16:00", "2026-12-30"),
  shut("2026-12-31", "2027-01-01"),
  day("2027-01-02", "09:00", "16:00"),
  day("2027-01-03", "08:00", "16:00"),
];
export const HOLIDAY_SCHEMA: Record<string, object[]> = {
  reading: [shut("2026-12-22", "2027-01-01")],
  beaconsfield: openSchema,
  datchet: openSchema,
};
