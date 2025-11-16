import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import './mocks/authRepositoryMock';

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
      <QueryClientProvider client={testQueryClient}>{ui}</QueryClientProvider>,
    ),
  };
};
