import { useEffect, useState } from 'react';

const currencies = ['USD', 'EUR', 'JPY', 'CNY'] as const;
const symbols: Record<string, string> = {
  USD: '$',
  EUR: '€',
  JPY: '¥',
  CNY: '¥',
};
const updateIntervalMs = 30_000;

function formatTickerValue(rates: Record<string, number>): string {
  return currencies
    .map((currency) => {
      const price = rates[currency];

      return typeof price === 'number' ? `BCH/${currency} ${symbols[currency]}${price}` : undefined;
    })
    .filter((entry): entry is string => Boolean(entry))
    .join(' • ');
}

interface TickerProps {
  loadingLabel?: string;
}

export function Ticker({ loadingLabel = 'Loading...' }: TickerProps) {
  const [value, setValue] = useState(loadingLabel);

  useEffect(() => {
    const abortController = new AbortController();

    async function refresh() {
      try {
        const response = await fetch(`https://min-api.cryptocompare.com/data/price?fsym=BCH&tsyms=${currencies.join(',')}`, {
          signal: abortController.signal,
        });

        if (!response.ok) {
          throw new Error(`Ticker request failed with ${response.status}`);
        }

        const rates = (await response.json()) as Record<string, number>;
        const formatted = formatTickerValue(rates);

        setValue(formatted || 'N/A');
      } catch {
        setValue((current) => (current.includes('BCH/') ? current : 'N/A'));
      }
    }

    void refresh();
    const timer = window.setInterval(refresh, updateIntervalMs);

    return () => {
      abortController.abort();
      window.clearInterval(timer);
    };
  }, []);

  return <span id="ticker_value">{value}</span>;
}
