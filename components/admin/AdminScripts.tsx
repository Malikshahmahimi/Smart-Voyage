'use client';

import { useEffect } from 'react';
import { initAdminPage } from '@/lib/admin';

/** Starts the admin page's login, leads table and panels after it loads. */
export default function AdminScripts() {
  useEffect(() => {
    initAdminPage();
  }, []);
  return null;
}
