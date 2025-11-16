import type { UserProfile } from '@/modules/auth/models/UserProfile';

export const userCredentials = {
  username: 'fakeuser',
  password: 'User123!',
};

export const userProfile: UserProfile = {
  username: 'fakeuser',
  id: 'fakeuserasdfg12345',
  name: 'Fake',
  surname: 'User',
  email: 'mail@example.com',
  createdAt: new Date(),
  updatedAt: new Date(),
  userProfiles: [],
};
