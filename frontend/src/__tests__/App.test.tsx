import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App';

describe('AI Quota Saver UI', () => {
  it('renders hero, coverage disclosure, and exploded view layers', () => {
    render(<App />);
    expect(screen.getByText(/Never lose Antigravity/i)).toBeInTheDocument();
    expect(screen.getByText(/Coverage: 13 \/ 54 conversations \(24.1%\)/i)).toBeInTheDocument();
    expect(screen.getByText(/Visible Prompt/i)).toBeInTheDocument();
    expect(screen.getByText(/5-Hour vs\. 7-Day Quota State/i)).toBeInTheDocument();
  });

  it('runs Goal-First Prompt Optimizer with simple-task bypass and scoped output', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Optimizer/i }));
    fireEvent.click(screen.getByRole('button', { name: /Refine Prompt/i }));
    expect(screen.getByText(/Scoped Execution Plan/i)).toBeInTheDocument();

    const textarea = screen.getByLabelText(/Draft Prompt/i);
    fireEvent.change(textarea, { target: { value: 'What is FastAPI?' } });
    fireEvent.click(screen.getByRole('button', { name: /Refine Prompt/i }));
    expect(screen.getByText(/Simple-Task Bypass Active/i)).toBeInTheDocument();
  });

  it('renders all 4 training modules and does not advertise deferred Claude/Codex as active', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: /Docs & Trainings/i }));
    expect(screen.getByText(/Interactive Walkthroughs & Video Scripts/i)).toBeInTheDocument();
    expect(screen.getByText(/AI Pro 5h-vs-Weekly Optimization Playbook/i)).toBeInTheDocument();
    expect(screen.queryByText(/Claude Code Active/i)).not.toBeInTheDocument();
  });
});
