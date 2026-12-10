import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ShareButton } from "./ShareButton.js";

describe("ShareButton", () => {
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
  });

  it("uses navigator.share when supported", async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal("navigator", Object.create(navigator, { share: { value: share } }));
    render(<ShareButton title="Venn Diagrams" text="Read on Neponix" url="https://neponix.com/learn/1" />);

    fireEvent.click(screen.getByRole("button", { name: "Share" }));
    await waitFor(() =>
      expect(share).toHaveBeenCalledWith({
        title: "Venn Diagrams",
        text: "Read on Neponix",
        url: "https://neponix.com/learn/1",
      }),
    );
  });

  it("falls back to clipboard and shows Copied feedback when navigator.share is unavailable", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal(
      "navigator",
      Object.create(navigator, {
        share: { value: undefined },
        clipboard: { value: { writeText } },
      }),
    );
    render(<ShareButton title="SEE GPA" text="My SEE GPA: 3.82" url="https://neponix.com/gpa-calculator" />);

    fireEvent.click(screen.getByRole("button", { name: "Share" }));
    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith("My SEE GPA: 3.82\nhttps://neponix.com/gpa-calculator"),
    );
    expect(await screen.findByRole("button", { name: "Copied" })).toBeTruthy();
  });

  it("supports a custom button label such as Challenge a friend", () => {
    render(
      <ShareButton
        title="Sets"
        text="Can you beat my score?"
        url="https://neponix.com/practice/custom"
        label="Challenge a friend"
        variant="button"
      />,
    );
    expect(screen.getByRole("button", { name: "Challenge a friend" })).toBeTruthy();
  });
});
