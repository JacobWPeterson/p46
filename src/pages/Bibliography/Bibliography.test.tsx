import { render, screen } from '@testing-library/react';

import { Bibliography } from './Bibliography';

describe('Bibliography', () => {
  it('should render correctly', () => {
    render(<Bibliography />);

    expect(screen.getByRole('heading', { level: 1, name: 'Bibliography' })).toBeInTheDocument();

    expect(screen.getByRole('heading', { level: 2, name: 'Unknown Authors' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 2,
        name: 'Online Anonymous Resources'
      })
    ).toBeInTheDocument();

    expect(screen.getByText(/These links to Amazon are affiliate links/)).toBeInTheDocument();

    const amazonLink = screen.getByRole('link', { name: /God’s Library/ });

    expect(amazonLink).toHaveAttribute('href', expect.stringContaining('tag=jacobwpeterso-20'));
    expect(amazonLink).toHaveAttribute('href', expect.stringContaining('i=stripbooks'));
  });
});
