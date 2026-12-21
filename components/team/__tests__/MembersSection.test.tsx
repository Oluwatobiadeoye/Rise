import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MembersSection } from "../MembersSection";

describe("MembersSection", () => {
  it("renders the Team Members heading and each member with their school", () => {
    render(<MembersSection />);
    expect(
      screen.getByRole("heading", { level: 2, name: "Team Members" }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 3, name: "Mojetoluwa Benaiah Adeyemo" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Graphic Designer and Social Media Manager"),
    ).toBeInTheDocument();
    expect(screen.getByText(/class of 2025/)).toBeInTheDocument();
    expect(screen.getByText(/Olivet Baptist High School/)).toBeInTheDocument();
  });
});
