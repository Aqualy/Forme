module.exports = {
  preset: 'jest-expo',
  transformIgnorePatterns: require('jest-expo/jest-preset').transformIgnorePatterns.map((pattern) => pattern.replace('.pnpm|', '.pnpm|@noble|')),
  roots: ['<rootDir>/tests'],
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/src/$1' },
};
