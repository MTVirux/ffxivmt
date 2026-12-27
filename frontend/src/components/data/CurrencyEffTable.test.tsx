import * as React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router';
import { expect, it } from 'vitest';
import CurrencyEffTable from '@/components/data/CurrencyEffTable';

const trade = {
  price: 5,
  currency_id: 28,
  currency_name: 'Allagan Tomestone of Poetics',
  min_price: 25,
  regular_sale_velocity: 10,
  median_stack_size: 10,
  daily_market_cap: 250,
  daily_market_cap_percent: 50,
};
const rows: React.ComponentProps<typeof CurrencyEffTable>['rows'] = [
  { ...trade, id: 2, name: 'Fire Shard', ffmt_score: 1 },
  { ...trade, id: 3, name: 'Ice Shard', ffmt_score: 2 },
];

it('keeps market links paired with items when the table sorts by score', () => {
  const html = renderToStaticMarkup(
    <MemoryRouter>
      <CurrencyEffTable rows={rows} />
    </MemoryRouter>,
  );

  const [, first, second] = html.split('<tbody>')[1].split('<tr');
  expect(first).toContain('href="/item/3"');
  expect(first).toContain('data-test-id="universalis-3"');
  expect(first).toContain('href="https://universalis.app/market/3"');
  expect(second).toContain('href="/item/2"');
  expect(second).toContain('data-test-id="universalis-2"');
  expect(second).toContain('href="https://universalis.app/market/2"');
});
