export const AuthBasePath = 'auth';

export const AuthRouteSegments = {
  Login: 'login',
  ForgotPassword: 'forgot-password',
  Register: 'register',
} as const;

export const AuthFullRoutePaths = {
  base: `/${AuthBasePath}`,
  login: `/auth/login`,
  forgotPassword: '/auth/forgot-password',
  register: '/auth/register',
};
