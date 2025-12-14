module.exports = {
  testEnvironment: 'node',
  roots: ['<rootDir>/src/', '<rootDir>/test/'],
  setupFiles: ['<rootDir>/test/setup-env.ts'],
  setupFilesAfterEnv: ['<rootDir>/test/setup-mocks.ts'],
  testMatch: ['**/*.test.ts'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { isolatedModules: true }],
  },
  coveragePathIgnorePatterns: ['<rootDir>/lib/*', '<rootDir>/bin/*'],
  moduleFileExtensions: ['ts', 'js'],
  collectCoverageFrom: ['**/*.{ts,tsx}', '!**/node_modules/**'],
  collectCoverage: true,
  coverageThreshold: {
    global: {
      branches: 100,
      functions: 100,
      lines: 100,
      statements: 100,
    },
  },
  coverageReporters: ['json', 'lcov', 'text'],
  coverageDirectory: './coverage',
  moduleNameMapper: {
    '^@functions/(.*)': '<rootDir>/src/functions/$1',
    '^@core/(.*)': '<rootDir>/src/core/$1',
    '^@shared/(.*)': '<rootDir>/src/shared/$1',
  },
};
