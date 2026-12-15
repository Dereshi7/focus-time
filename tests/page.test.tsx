import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Home from "@/app/page";

test("shows 25:00 and an empty session list at first", () => {
  render(<Home />);
  expect(screen.getByText("25:00")).toBeInTheDocument();
  expect(screen.getByText(/No sessions yet/)).toBeInTheDocument();
});

test("Start button changes to Pause when clicked", async () => {
  render(<Home />);
  await userEvent.click(screen.getByRole("button", { name: "Start" }));
  expect(screen.getByRole("button", { name: "Pause" })).toBeInTheDocument();
});