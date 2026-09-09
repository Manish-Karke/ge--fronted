import { useState } from 'react';

import type { AuthUser } from '@/features/auth/domain/entities/AuthUser';

export function useAuthViewModel() {
  const [user, setUser] = useState<AuthUser | null>(null);

  return { user, setUser };
}