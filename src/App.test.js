import { render, screen } from '@testing-library/react';
import App from '../App';

test('renders trending movies heading', () => {
    render(<App />);
    const headingElement = screen.getByText(/Trending Movies/i);
    expect(headingElement).toBeInTheDocument();
}); 