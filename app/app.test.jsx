import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { App } from './app';
import { addItem, loadLists, setItemHasBought } from './actions/action';

vi.mock('./actions/action', () => ({
  isConfigured: () => true,
  loadLists: vi.fn(),
  addItem: vi.fn(),
  setItemHasBought: vi.fn()
}));

const fields = { name: '玩具', price: '50', hasBought: false };
const item = { id: 'item-1', get: field => fields[field] };
const category = { id: 'class-1', get: () => '模型' };

beforeEach(() => {
  loadLists.mockResolvedValue({ items: [item], classes: [category] });
  addItem.mockResolvedValue(item);
  setItemHasBought.mockResolvedValue(item);
});
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

test('opens an item and records that it was bought', async () => {
  render(<MemoryRouter><App /></MemoryRouter>);
  fireEvent.click(await screen.findByRole('button', { name: /玩具/ }));
  fireEvent.click(screen.getByRole('button', { name: 'Yes, has bought!' }));
  await waitFor(() => expect(setItemHasBought).toHaveBeenCalledWith(item, true));
});

test('submits an item in the selected category', async () => {
  render(<MemoryRouter initialEntries={['/Add']}><App /></MemoryRouter>);
  await screen.findByText('模型');
  fireEvent.change(screen.getByRole('textbox', { name: '名稱' }), { target: { value: '新玩具' } });
  fireEvent.click(screen.getByRole('button', { name: '送出' }));
  await waitFor(() => expect(addItem).toHaveBeenCalledWith(
    { name: '新玩具', subtitle: '', describe: '', price: 'N/A' }, category, null
  ));
});
