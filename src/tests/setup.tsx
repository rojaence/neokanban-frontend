import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import './mocks/authRepositoryMock';
import './mocks/otpRepositoryMock';
import { MemoryRouter, Navigate, Route, Routes } from 'react-router';
import { DashboardFullRoutePaths } from '@/modules/dashboard/constants/dashboardRoutePaths';
import { DashboardMock } from './mocks/views/DashboardMock';

export const createTestQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
};

export const renderWithAppConfig = ({
  ui,
  routes,
}: {
  ui: React.ReactNode;
  routes?: React.ReactNode; // <Routes> children
}) => {
  const testQueryClient = createTestQueryClient();

  return render(
    <MemoryRouter>
      <Routes>
        <Route path="*" element={<Navigate to="/" replace />} />
        {routes ?? (
          <Route
            path={DashboardFullRoutePaths.base}
            element={<DashboardMock />}
          />
        )}
      </Routes>

      <QueryClientProvider client={testQueryClient}>{ui}</QueryClientProvider>
    </MemoryRouter>,
  );
};
