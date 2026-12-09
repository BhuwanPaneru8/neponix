import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { afterEach, describe, expect, it } from "vitest";
import { ExamCalendar } from "./ExamCalendar.js";

function renderCalendar() {
  return render(
    <MemoryRouter>
      <ExamCalendar />
    </MemoryRouter>,
  );
}

describe("ExamCalendar page", () => {
  afterEach(() => {
    cleanup();
  });

  it("renders Nepal exam countdowns and filters between board and entrance exams", () => {
    renderCalendar();
    expect(screen.getByRole("heading", { name: /Nepal exam calendar/i })).toBeTruthy();
    expect(screen.getByText("SEE (Class 10 Board Exam)")).toBeTruthy();
    expect(screen.getByText("IOE (Pulchowk) BE Entrance")).toBeTruthy();

    fireEvent.click(screen.getByRole("tab", { name: "Entrance & Loksewa" }));
    expect(screen.getByText("IOE (Pulchowk) BE Entrance")).toBeTruthy();
    expect(screen.queryByText("SEE (Class 10 Board Exam)")).toBeNull();

    fireEvent.click(screen.getByRole("tab", { name: "Board exams" }));
    expect(screen.getByText("SEE (Class 10 Board Exam)")).toBeTruthy();
    expect(screen.queryByText("IOE (Pulchowk) BE Entrance")).toBeNull();
  });

  it("converts BS dates to AD and AD dates back to BS", () => {
    renderCalendar();

    // BS -> AD: 2083 Baisakh 1 = 2026-04-14
    fireEvent.change(screen.getByLabelText("BS Year"), { target: { value: "2083" } });
    fireEvent.change(screen.getByLabelText("BS Month"), { target: { value: "1" } });
    fireEvent.change(screen.getByLabelText("BS Day"), { target: { value: "1" } });
    expect(screen.getByText(/ISO: 2026-04-14/)).toBeTruthy();

    // Switch to AD -> BS: 2026-04-14 = 1 Baisakh 2083
    fireEvent.click(screen.getByRole("tab", { name: "AD → BS" }));
    fireEvent.change(screen.getByLabelText("Gregorian date (AD)"), { target: { value: "2026-04-14" } });
    expect(screen.getByText("1 Baisakh 2083")).toBeTruthy();
    expect(screen.getByText(/१ बैशाख २०८३/)).toBeTruthy();
  });
});
