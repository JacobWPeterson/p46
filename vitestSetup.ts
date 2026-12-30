import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';

beforeEach(() => {
  // Mock scrollTo which doesn't exist in jsdom
  if (!HTMLElement.prototype.scrollTo) {
    HTMLElement.prototype.scrollTo = (): void => undefined;
  }
});

afterEach(() => {
  cleanup();
});
