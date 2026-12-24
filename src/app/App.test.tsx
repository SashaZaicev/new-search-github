import React from 'react';
import { render } from '@testing-library/react';
import App from './App';
import { Provider } from 'react-redux';
import { store } from './store';
import { MemoryRouter } from 'react-router-dom';

test('renders the application with routing and store', () => {
  const {container} = render(<Provider store={store}><MemoryRouter><App /></MemoryRouter></Provider>);
  expect(container.firstElementChild).toBeInTheDocument();
});
