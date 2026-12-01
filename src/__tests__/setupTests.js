import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  // Clear all mocks after each test to avoid interference between tests
  cleanup();
});
