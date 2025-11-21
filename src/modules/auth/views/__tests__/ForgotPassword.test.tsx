/* eslint-disable @typescript-eslint/no-unnecessary-type-assertion */
import {
  generateCodeByEmail,
  verifyCodeByEmail,
} from '@/modules/otp/repositories/otpRepository';
import { generatedOtpCode, mockOtp } from '@/tests/fixtures/otpFixture';
import { renderWithAppConfig } from '@/tests/setup';
import { cleanup, fireEvent, screen } from '@testing-library/react';
import { describe, expect, test, vi, afterEach } from 'vitest';
import { ForgotPassword } from '../ForgotPassword';
import { translationResources } from '@/translation/translationService';
import { userCredentials, userProfile } from '@/tests/fixtures/authFixture';
import { resetPassword } from '../../repositories/authRepository';

describe('ForgotPassword view', () => {
  const generateCodeMock = vi.mocked(generateCodeByEmail);
  const resetPasswordMock = vi.mocked(resetPassword);
  const verifyCodeMock = vi.mocked(verifyCodeByEmail);
  generateCodeMock.mockResolvedValue({
    statusCode: 200,
    message: '',
    data: generatedOtpCode,
  });

  resetPasswordMock.mockResolvedValue({
    statusCode: 200,
    message: '',
    data: 'Credenciales actualizadas',
  });

  verifyCodeMock.mockResolvedValue({
    statusCode: 200,
    message: '',
    data: { otpToken: mockOtp },
  });

  afterEach(() => {
    cleanup();
    vi.clearAllMocks();
  });

  test('should render correct form componenet by step', async () => {
    renderWithAppConfig({
      ui: <ForgotPassword />,
    });
    const emailInput = (await screen.findByLabelText(
      translationResources.es.auth.labels.email,
    )) as HTMLInputElement;
    fireEvent.change(emailInput, {
      target: { value: userProfile.email },
    });
    let submitButton = screen.getByRole('button', {
      name: translationResources.es.auth.send,
    });
    fireEvent.click(submitButton);

    const otpInput = (await screen.findByLabelText(
      translationResources.es.auth.labels.code,
    )) as HTMLInputElement;

    fireEvent.change(otpInput, {
      target: { value: mockOtp },
    });

    submitButton = screen.getByRole('button', {
      name: translationResources.es.common.actions.verify,
    });
    fireEvent.click(submitButton);
    const passwordInput = (await screen.findByLabelText(
      translationResources.es.auth.labels.password,
    )) as HTMLInputElement;

    const confirmPasswordInput = (await screen.findByLabelText(
      translationResources.es.auth.labels.confirmPassword,
    )) as HTMLInputElement;

    fireEvent.change(passwordInput, {
      target: { value: userCredentials.password },
    });
    fireEvent.change(confirmPasswordInput, {
      target: { value: userCredentials.password },
    });
    submitButton = screen.getByRole('button', {
      name: translationResources.es.auth.send,
    });
    fireEvent.click(submitButton);

    // VERIFICAR MODAL DE MENSAJE SATISFACTORIO DE CAMBIO DE CREDENCIALES
    const modalMessage = await screen.findAllByText(
      translationResources.es.auth.resetPasswordSuccess,
    );

    expect(modalMessage).toBeDefined();
  });
});
