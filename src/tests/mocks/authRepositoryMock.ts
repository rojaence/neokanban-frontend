import { vi } from 'vitest';

vi.mock('@/modules/auth/repositories/authRepository', () => ({
  login: vi.fn(),
}));
