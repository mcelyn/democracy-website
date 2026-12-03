import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

describe('Present ≠ Included Application', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('spins the 3D hero words on click and reveals their pillar briefs', async () => {
    const user = userEvent.setup();
    render(<App />);

    const heroRegion = screen.getByRole('region', {
      name: /Interactive 3D framework words/i,
    });

    const listenBtn = within(heroRegion).getByRole('button', { name: /Listen/i });
    expect(listenBtn).toHaveAttribute('aria-expanded', 'false');

    await user.click(listenBtn);

    expect(listenBtn).toHaveAttribute('aria-expanded', 'true');
    expect(listenBtn.querySelector('.word-3d-cube')).toHaveStyle({
      transform: 'rotateX(360deg) rotateY(0deg)',
    });
    expect(
      screen.getByText(/Participatory input before decisions are finalized/i)
    ).toBeInTheDocument();

    const dismantleBtn = within(heroRegion).getByRole('button', { name: /Dismantle/i });
    await user.click(dismantleBtn);
    expect(dismantleBtn).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByText(/Concrete institutional reform of policies and gatekeeping/i)
    ).toBeInTheDocument();
  });

  it('switches chart modes cleanly for Inside Higher Ed and NACE datasets', async () => {
    const user = userEvent.setup();
    render(<App />);

    const fullViewBtn = screen.getByRole('button', { name: /Full 5-Tier View/i });
    await user.click(fullViewBtn);
    expect(screen.getByText('Above Average')).toBeInTheDocument();

    const pellTab = screen.getByRole('button', { name: /^Pell$/i });
    await user.click(pellTab);
    expect(screen.getByText('Pell Grant Recipient')).toBeInTheDocument();
    expect(screen.getByText('Not a Pell Grant Recipient')).toBeInTheDocument();
  });

  it('shows the Thank You page after form submission and adds the proposal to the tracker', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.type(
      screen.getByLabelText(/3\. Proposal Headline/i),
      'Fund evening childcare grants for student parents'
    );
    await user.type(
      screen.getByLabelText(/4\. Observed Barrier or Exclusion/i),
      'Evening seminar participation drops for caregiving students without subsidized care.'
    );
    await user.type(
      screen.getByLabelText(/5\. Concrete Policy or Practice Change/i),
      'Provide semester childcare microgrants administered through Financial Aid.'
    );

    await user.click(
      screen.getByRole('button', { name: /Submit Proposal to Public Tracker/i })
    );

    const thankYou = screen.getByTestId('thank-you-view');
    expect(within(thankYou).getByText(/Thank you for submitting\./i)).toBeInTheDocument();
    expect(within(thankYou).getByText(/Case ID: PNI-2026-/i)).toBeInTheDocument();

    expect(
      screen.getByText('Fund evening childcare grants for student parents')
    ).toBeInTheDocument();
  });

  it('filters the public accountability tracker by status', async () => {
    const user = userEvent.setup();
    render(<App />);

    const trackerSection = screen.getByLabelText(/Every proposal tracked/i);
    const filterGroup = within(trackerSection).getByRole('group', {
      name: /Filter by proposal status/i,
    });

    await user.click(within(filterGroup).getByRole('button', { name: /^Declined$/i }));

    expect(
      within(trackerSection).getByText(
        /Mandate live public Q&A prior to all tuition and mandatory student fee increases/i
      )
    ).toBeInTheDocument();
    expect(
      within(trackerSection).queryByText(
        /Convert all campus-hosted summer research assistantships from volunteer to paid hourly stipends/i
      )
    ).not.toBeInTheDocument();
  });
});
