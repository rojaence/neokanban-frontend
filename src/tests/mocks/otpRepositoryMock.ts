import { vi } from 'vitest';

vi.mock('@/modules/otp/repositories/otpRepository', () => ({
  generateCode: vi.fn(),
  verifyCode: vi.fn(),
  generateCodeByEmail: vi.fn(),
  verifyCodeByEmail: vi.fn(),
}));
