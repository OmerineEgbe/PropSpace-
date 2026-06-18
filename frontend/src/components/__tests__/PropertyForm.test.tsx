import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { PropertyForm } from '../PropertyForm';

describe('PropertyForm', () => {
  test('prevents invalid property submission', async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<PropertyForm submitLabel="Create Property" onSubmit={onSubmit} />);

    await user.click(screen.getByRole('button', { name: /create property/i }));

    expect(await screen.findByText(/title is required/i)).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });
});
