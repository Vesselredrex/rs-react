import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { App } from './App';
import type { SavedLocation } from './types';

// Smoke test — proves the Vitest + RTL + jsdom + jest-dom setup works.
// Replace / expand with real behavior tests as you build the app (see TASK.md, Feature 8).
beforeEach(() => {
  window.localStorage.clear();
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  vi.restoreAllMocks();
});

describe('App', () => {
  it('renders the starting heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /weather dashboard/iu })).toBeInTheDocument();
  });

  it('shows a readable alert when the city search request fails', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status: 503 }));
    const user = userEvent.setup();

    render(<App />);
    await user.type(screen.getByRole('textbox', { name: /city/iu }), 'Kyiv');
    await user.click(screen.getByRole('button', { name: /search/iu }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      /could not reach the city search service\. please try again\./iu,
    );
  });
});

describe('successful search', () => {
  it('displays the weather after a successful metric search', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            results: [{ name: 'Kyiv', latitude: 50.45, longitude: 30.52 }],
          }),
          { status: 200 },
        ),
      )
      .mockResolvedValueOnce(
        new Response(
          JSON.stringify({
            current: { temperature_2m: 18, weather_code: 1 },
          }),
          { status: 200 },
        ),
      );
    const user = userEvent.setup();

    render(<App />);
    await user.type(screen.getByRole('textbox', { name: /city/iu }), 'Kyiv');
    await user.click(screen.getByRole('button', { name: /search/iu }));

    expect(await screen.findByRole('heading', { name: 'Kyiv' })).toBeInTheDocument();
    expect(screen.getByText('18 °C')).toBeInTheDocument();
    expect(String(fetchMock.mock.calls[1]?.[0])).toContain('temperature_unit=celsius');
  });
});

describe('saved locations', () => {
  it('displays the updated temperature after refetching a saved city', async () => {
    const savedLocation: SavedLocation = {
      id: 'kyiv',
      name: 'Kyiv',
      latitude: 50.45,
      longitude: 30.52,
      units: 'metric',
      weather: { tempC: 18, code: 1, fetchedAt: 1 },
      status: 'success',
    };
    window.localStorage.setItem(
      'weather-dashboard:saved-locations',
      JSON.stringify([savedLocation]),
    );
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          current: { temperature_2m: 22, weather_code: 2 },
        }),
        { status: 200 },
      ),
    );
    const user = userEvent.setup();

    render(<App />);
    await user.click(screen.getByRole('button', { name: /refetch kyiv/iu }));

    expect(await screen.findByText('22 °C')).toBeInTheDocument();
  });
});
