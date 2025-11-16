import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import './mocks/authRepositoryMock';
import './mocks/otpRepositoryMock';
import { MemoryRouter } from 'react-router';

export const createTestQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
};

export const renderWithAppConfig = (ui: React.ReactNode) => {
  const testQueryClient = createTestQueryClient();

  return {
    ...render(
      <MemoryRouter>
        <QueryClientProvider client={testQueryClient}>{ui}</QueryClientProvider>
      </MemoryRouter>,
    ),
  };
};
