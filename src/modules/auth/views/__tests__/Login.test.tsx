/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion */
import { afterEach, describe, expect, test, vi } from 'vitest';
import { login } from '../../repositories/authRepository';
import { cleanup, screen, fireEvent, waitFor } from '@testing-library/react';
import { renderWithAppConfig } from '@/tests/setup';
import { Login } from '../Login';
import { translationResources } from '@/translation/translationService';
import { authAccess, userCredentials } from '@/tests/fixtures/authFixture';
import { DashboardMock } from '@/tests/mocks/views/DashboardMock';
import { Route } from 'react-router';
import { DashboardFullRoutePaths } from '@/modules/dashboard/constants/dashboardRoutePaths';

describe('Login view', () => {
  const loginMock = vi.mocked(login);
  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  test('should redirect to dashboard with valid credentials', async () => {
    renderWithAppConfig({
      ui: <Login />,
      routes: (
        <>
          <Route
            path={DashboardFullRoutePaths.base}
            element={<DashboardMock />}
          />
        </>
      ),
    });
    loginMock.mockResolvedValueOnce({
      message: '',
      data: authAccess,
      statusCode: 200,
    });
    const emailInput = (await screen.findByLabelText(
      translationResources.es.auth.labels.username,
    )) as HTMLInputElement;
    const passwordInput = (await screen.findByLabelText(
      translationResources.es.auth.labels.password,
    )) as HTMLInputElement;
    const submitButton = screen.getByRole('button', {
      name: translationResources.es.auth.logIn,
    });
    fireEvent.change(emailInput, {
      target: { value: userCredentials.username },
    });
    fireEvent.change(passwordInput, {
      target: { value: userCredentials.password },
    });
    fireEvent.click(submitButton);
    await waitFor(() => {
      expect(screen.getByText(/Dashboard/i)).toBeDefined();
    });
  });
});
