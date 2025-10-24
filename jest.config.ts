/* eslint-disable @typescript-eslint/no-var-requires */
import type { Config } from 'jest';
const { pathsToModuleNameMapper } = require('ts-jest');
//const { compilerOptions } = require('./tsconfig');

// tsconfig.json references
const compilerOptions = {
  baseUrl: './',
  paths: {
    '@core/*': ['src/core/*'],
    '@app/*': ['src/app/*'],
    '@infra/*': ['src/infra/*'],
    '@test/*': ['test/*'],
  },
};
const { baseUrl, paths } = compilerOptions;

const jestConfig: Config = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  coveragePathIgnorePatterns: [
    '<rootDir>/build/',
    '<rootDir>/dist/',
    '<rootDir>/node_modules/',
  ],
  //coverageDirectory: '<rootDir>/coverage/',
  testMatch: ['**/test/**/*.test.+(ts)'],
  //verbose: true,
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
  forceExit: true,
  //testTimeout: 10000,
  modulePaths: [baseUrl],
  moduleNameMapper: pathsToModuleNameMapper(paths),
  modulePathIgnorePatterns: ['<rootDir>/config/'],
  verbose: true,
};

export default jestConfig;
