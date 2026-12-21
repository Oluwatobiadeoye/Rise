import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MembersSection } from "../MembersSection";

describe("MembersSection", () => {
  it("renders the Members heading and each member with their school", () => {
    render(<MembersSection />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Members" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Benaiah Adeyemo Mojetoluwa" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Graphic Designer and Social Media Manager"),
    ).toBeInTheDocument();
    expect(screen.getByText(/class of 2025/)).toBeInTheDocument();
    expect(screen.getByText(/Olivet Baptist High School/)).toBeInTheDocument();
  });
});
