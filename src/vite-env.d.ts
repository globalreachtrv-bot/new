
/// <reference types="vite/client" />

interface Window {
  normalizeRoute: (path: string) => string;
  directUrlAccess?: {
    path: string;
    search?: string;
    hash?: string;
  };
}
