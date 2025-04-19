
/// <reference types="vite/client" />

interface Window {
  normalizeRoute: (path: string) => string;
}

interface ImportMeta {
  readonly env: {
    readonly VITE_APP_DEBUG?: string;
    readonly [key: string]: string | undefined;
  };
}
