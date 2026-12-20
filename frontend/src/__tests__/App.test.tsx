import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('AI Quota Saver v2 Neumorphic Light + Dark UI', () => {
  it('renders plain-human hero, interactive 3-slide walkthrough, and Light/Dark toggle', () => {
    render(<App />);
    expect(screen.getByText(/Know when your Antigravity quota will run out/i)).toBeInTheDocument();
    expect(screen.getByText(/THE 5-HOUR ILLUSION/i)).toBeInTheDocument();

    fireEvent.click(screen.getByLabelText(/Next slide/i));
    expect(screen.getByText(/THE HIDDEN 7-DAY CEILING/i)).toBeInTheDocument();

    const toggle = screen.getByRole('switch');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    fireEvent.click(toggle);
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('runs Prompt Helper with sample chips, copy button, and simple-question bypass', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Prompt Helper/i }));
    fireEvent.click(screen.getByRole('button', { name: /Try: Vague repo fix/i }));
    expect(screen.getByText(/Scoped Plan Ready/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Copy Prompt/i })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Try: Quick question/i }));
    expect(screen.getByText(/Simple Question — Kept Short/i)).toBeInTheDocument();
  });

  it('renders Simple Guide master-detail and TickRunwayDial with preset buttons', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Simple Guide/i }));
    expect(screen.getByText(/Beat the 5-Hour vs\. 7-Day Trap/i)).toBeInTheDocument();
    expect(screen.getByText(/~1\.1d/i)).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Light Day/i }));
    expect(screen.getByText(/~3\.9d/i)).toBeInTheDocument();
  });
});
