import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import App from './App';

describe('Present ≠ Included Multi-Page Application', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.location.hash = '#/';
    window.scrollTo = () => {};
  });

  it('renders the #FF3300 splash logo and screenshot-faithful homepage with interactive 3D spinning pillars', async () => {
    const user = userEvent.setup();
    render(<App />);

    const splashStage = screen.getByTestId('splash-logo-stage');
    expect(within(splashStage).getByAltText('Present ≠ Included')).toBeInTheDocument();

    expect(
      screen.getByRole('heading', { name: /FIND YOUR VOICE\./i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /DON'T JUST GIVE US A VOICE\. GIVE US A SAY\./i,
      })
    ).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /ONLINE FORM/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /DASHBOARD/i })).toBeInTheDocument();

    const listenBtn = screen.getByRole('button', { name: /^Listen$/i });
    await user.click(listenBtn);
    expect(listenBtn).toHaveAttribute('aria-expanded', 'true');
    expect(listenBtn.querySelector('.lime-pillar-word-3d')).toHaveStyle({
      transform: 'rotateX(360deg)',
    });
  });

  it('navigates to the Statistics second page and switches paid internship views', async () => {
    const user = userEvent.setup();
    render(<App />);

    const header = screen.getByRole('banner');
    await user.click(within(header).getByRole('link', { name: /^Statistics$/i }));

    expect(
      screen.getByRole('heading', { name: /BEYOND ACCESS\. BELONGING\./i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /DO PEOPLE FEEL ACCEPTED\?/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /IS ACCESS EQUAL\?/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Pell & First-Gen/i }));
    expect(screen.getByText('Pell Grant Recipient')).toBeInTheDocument();
    expect(screen.getByText('53.5%')).toBeInTheDocument();
  });

  it('submits a proposal on the Online Form page, shows Thank You view, and adds it to Dashboard', async () => {
    const user = userEvent.setup();
    render(<App />);

    const header = screen.getByRole('banner');
    await user.click(within(header).getByRole('link', { name: /SHARE YOUR IDEA/i }));

    expect(screen.getByRole('heading', { name: /SHARE YOUR IDEA\./i })).toBeInTheDocument();
    expect(screen.getByText(/Live Leadership Letter Preview/i)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /WHAT HAPPENS NEXT/i })).toBeInTheDocument();

    const examplesGroup = screen.getByRole('group', { name: /Proposal examples/i });
    await user.click(within(examplesGroup).getByRole('button', { name: /^LISTEN$/i }));
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByText(/Example · LISTEN/i)).toBeInTheDocument();
    expect(
      within(dialog).getByText(/Require 14-day student & staff comment periods/i)
    ).toBeInTheDocument();
    await user.click(within(dialog).getByRole('button', { name: /Close/i }));
    expect(screen.getByLabelText(/PROPOSAL HEADLINE/i)).toHaveValue('');

    await user.selectOptions(
      screen.getByLabelText(/ADDRESSEE/i),
      '__custom__'
    );
    await user.type(
      screen.getByLabelText(/Custom addressee/i),
      'Dean of Student Life'
    );
    await user.type(
      screen.getByLabelText(/SEND-TO EMAIL/i),
      'dean@university.edu'
    );
    await user.type(
      screen.getByLabelText(/PROPOSAL HEADLINE/i),
      'Fund evening childcare grants for student parents'
    );
    await user.type(
      screen.getByLabelText(/WHAT IS IN YOUR WAY\?/i),
      'Evening seminar participation drops for caregiving students without subsidized care.'
    );
    await user.type(
      screen.getByLabelText(/WHAT WOULD FIX IT\?/i),
      'Provide semester childcare microgrants administered through Financial Aid.'
    );

    expect(screen.getByText(/TO: Dean of Student Life <dean@university\.edu>/i)).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', { name: /SEND YOUR IDEA/i })
    );

    const thankYou = screen.getByTestId('thank-you-view');
    expect(within(thankYou).getByText(/Thank you for submitting\./i)).toBeInTheDocument();
    expect(within(thankYou).getByText(/Case ID: PNI-2026-/i)).toBeInTheDocument();

    await user.click(
      within(thankYou).getByRole('button', { name: /View in Public Tracker/i })
    );

    expect(
      screen.getByText('Fund evening childcare grants for student parents')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        name: /EVERY PROPOSAL TRACKED\. EVERY DECISION EXPLAINED\./i,
      })
    ).toBeInTheDocument();

    const trackerSection = screen.getByLabelText(/Public proposal tracker/i);
    const filterGroup = within(trackerSection).getByRole('group', {
      name: /Status filter pills/i,
    });
    await user.click(within(filterGroup).getByRole('button', { name: /^Declined$/i }));
    expect(
      within(trackerSection).getByText(
        /Mandate live public Q&A prior to all tuition and mandatory student fee increases/i
      )
    ).toBeInTheDocument();
  });

  it('navigates cleanly to dedicated Listen, Measure, and Dismantle pages', async () => {
    const user = userEvent.setup();
    render(<App />);

    const header = screen.getByRole('banner');

    await user.click(within(header).getByRole('link', { name: /^Listen$/i }));
    expect(screen.getByRole('heading', { name: /^LISTEN\.$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /HOW TO LISTEN/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /LEARN TO LISTEN BETTER/i })).toBeInTheDocument();

    await user.click(within(header).getByRole('link', { name: /^Measure$/i }));
    expect(screen.getByRole('heading', { name: /^MEASURE\.$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /WHAT WE COUNT/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /ACCESS IS NOT BELONGING/i })).toBeInTheDocument();

    await user.click(within(header).getByRole('link', { name: /^Dismantle$/i }));
    expect(screen.getByRole('heading', { name: /^DISMANTLE\.$/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /BARRIERS WE TAKE DOWN/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /BE ADMITTED\. THEN BELONG\./i })).toBeInTheDocument();
  });
});
