import { formatTime } from "@/lib/time";

test("formats 25 minutes", () => {
  expect(formatTime(1500)).toBe("25:00");
});

test("pads seconds with a zero", () => {
  expect(formatTime(65)).toBe("01:05");
});

test("never shows negative time", () => {
  expect(formatTime(-5)).toBe("00:00");
});