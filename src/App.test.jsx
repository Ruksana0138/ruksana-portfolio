import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("Ruksana B Portfolio", () => {
  it("renders developer identity, experience, and featured projects from resume", () => {
    render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: /Ruksana B/i })).toBeInTheDocument();
    expect(screen.getByText(/Senior Systems Engineer — Front-End \/ React Developer/i)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Blog Application" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "SkyCast — Weather Application" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Real-Time Chat Application" })).toBeInTheDocument();
    expect(screen.queryByText(/\+91 95627 90138/)).not.toBeInTheDocument();

    const liveDemoHrefs = screen
      .getAllByRole("link", { name: /live demo/i })
      .map((link) => link.getAttribute("href"));
    expect(liveDemoHrefs).toContain("https://blog-application-3pjv.vercel.app/");
    expect(liveDemoHrefs).toContain("https://hackathon-woodspo.vercel.app/");
  });

  it("switches interactive hero tabs and toggles mobile drawer and theme", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("tab", { name: /Architecture/i }));
    expect(screen.getByText(/frontendStack/i)).toBeInTheDocument();

    await user.click(screen.getByRole("tab", { name: /Quality/i }));
    expect(screen.getByText(/Jest \+ React Testing Library/i)).toBeInTheDocument();

    const menuButton = screen.getByRole("button", { name: /toggle navigation menu/i });
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("button", { name: /view \/ print resume/i })).toBeInTheDocument();

    const themeButton = screen.getByRole("button", { name: /switch to light mode/i });
    await user.click(themeButton);
    expect(document.documentElement.classList.contains("dark")).toBe(false);
    expect(screen.getByRole("button", { name: /switch to dark mode/i })).toBeInTheDocument();
  });

  it("highlights projects by skill, filters by category, and opens/closes case study modal", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "TanStack React Query" }));
    expect(screen.getByText(/Highlighting projects using/i)).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: /clear/i }));
    expect(screen.queryByText(/Highlighting projects using/i)).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "APIs & Data" }));
    expect(screen.getByRole("heading", { name: "SkyCast — Weather Application" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Blog Application" })).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "All" }));
    await user.click(screen.getByRole("button", { name: /open blog application case study/i }));

    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText(/Key Engineering Highlights/i)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /close case study/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows contact phone inside resume modal and validates contact form fields", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: "Resume / CV" }));
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText(/\+91 95627 90138/)).toBeInTheDocument();
    expect(screen.getByText(/ruksana-portfolio\.vercel\.app/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /print \/ save pdf/i })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /close resume/i }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: /send via email app/i }));
    expect(screen.getByText(/please complete all fields before sending/i)).toBeInTheDocument();
  });
});
