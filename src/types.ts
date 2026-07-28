export interface User {
  id: string;
  username: string;
  email: string;
  phone: string;
  country?: 'Saudi Arabia' | 'Pakistan' | 'Other';
  isVerified: boolean;
  createdAt?: string;
  invitedBy?: string;
}

export interface Friend {
  id: string;
  username: string;
  email: string;
  phone: string;
  country?: 'Saudi Arabia' | 'Pakistan' | 'Other';
}

export type ActiveTab = 'profile' | 'friends' | 'videocall' | 'settings' | 'hosting';
