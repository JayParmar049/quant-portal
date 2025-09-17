import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import StrategiesPage from '../components/Strategies/StrategiesPage';
import * as svc from '../services/strategiesService';
jest.mock('../services/strategiesService');

test('fetches strategies and displays rows', async () => {
  svc.fetchStrategies.mockResolvedValue({
    data: [{ id: '1', name: 'S1', status: 'Active', updated_at: new Date().toISOString() }],
    page: 1, pageSize: 10, total: 1, totalPages: 1
  });

  render(<StrategiesPage />);

  await waitFor(() => expect(svc.fetchStrategies).toHaveBeenCalled());
  expect(await screen.findByText('S1')).toBeInTheDocument();
});
