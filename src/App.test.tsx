import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

test('filters experiments and opens a keyboard-accessible utility dialog', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /serious about building/i })).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /utilities/i }));
  expect(screen.queryByRole('button', { name: /boids simulator/i })).not.toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: /character counter/i }));
  expect(screen.getByRole('dialog')).toHaveAccessibleName('Character counter');
  fireEvent.click(screen.getByRole('button', { name: /close experiment/i }));
});
