/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion */
import { expect, describe, test, vi, afterEach } from 'vitest';
import { screen, fireEvent, waitFor, cleanup } from '@testing-library/react';
import { LoginForm } from '../LoginForm';
import { login } from '@/modules/auth/repositories/authRepository';
import { renderWithAppConfig } from '@/tests/setup';
import { translationResources } from '@/translation/translationService';
import { userCredentials } from '@/tests/fixtures/authFixture';

describe('LoginForm component', () => {
  const onSuccess = vi.fn(() => console.log('Login success'));
  const loginMock = vi.mocked(login);
  loginMock.mockResolvedValue({
    statusCode: 200,
    message: '',
    data: { accessToken: 'token', refreshToken: 'refresh' },
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  test('should call onSucces when valid inputs', async () => {
    renderWithAppConfig({
      ui: <LoginForm onSuccess={onSuccess} />,
    });
    const passwordInput = (await screen.findByLabelText(
      translationResources.es.auth.labels.password,
    )) as HTMLInputElement;
    const usernameInput = (await screen.findByLabelText(
      translationResources.es.auth.labels.username,
    )) as HTMLInputElement;
    const submitButton = screen.getByRole('button', {
      name: translationResources.es.auth.logIn,
    });

    fireEvent.change(passwordInput, {
      target: { value: userCredentials.password },
    });
    fireEvent.change(usernameInput, {
      target: { value: userCredentials.username },
    });
    fireEvent.click(submitButton);

    expect(passwordInput).toBeDefined();
    expect(usernameInput).toBeDefined();
    expect(passwordInput.value).toBe(userCredentials.password);
    expect(usernameInput.value).toBe(userCredentials.username);
    await waitFor(() => {
      expect(onSuccess).toBeCalledTimes(1);
    });
  });

  test('should show validation message with empty inputs', async () => {
    renderWithAppConfig({
      ui: <LoginForm onSuccess={onSuccess} />,
    });
    const submitButton = screen.getByRole('button', {
      name: translationResources.es.auth.logIn,
    });
    fireEvent.click(submitButton);
    await waitFor(async () => {
      const passwordValidation = await screen.findAllByText(
        translationResources.es.common.validations.required,
      );
      expect(onSuccess).not.toHaveBeenCalled();
      expect(passwordValidation).toHaveLength(2);
    });
  });

  test('should show validation message with password empty', async () => {
    renderWithAppConfig({
      ui: <LoginForm onSuccess={onSuccess} />,
    });
    const submitButton = screen.getByRole('button', {
      name: translationResources.es.auth.logIn,
    });
    const usernameInput = (await screen.findByLabelText(
      translationResources.es.auth.labels.username,
    )) as HTMLInputElement;

    fireEvent.change(usernameInput, {
      target: { value: userCredentials.username },
    });
    fireEvent.click(submitButton);
    await waitFor(async () => {
      const passwordValidation = await screen.findAllByText(
        translationResources.es.common.validations.required,
      );
      expect(onSuccess).not.toHaveBeenCalled();
      expect(passwordValidation).toHaveLength(1);
    });
  });
});
