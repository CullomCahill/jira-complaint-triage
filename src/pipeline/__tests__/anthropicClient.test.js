// @forge/api is auto-mocked via __mocks__/@forge/api.js
import { parseJsonResponse, DEFAULT_MODEL } from '../anthropicClient.js';

describe('model selection', () => {
  test('default model is not a retired Sonnet 4 snapshot', () => {
    expect(DEFAULT_MODEL).not.toBe('claude-sonnet-4-20250514');
  });

  test('ANTHROPIC_MODEL env var overrides the default', () => {
    jest.resetModules();
    process.env.ANTHROPIC_MODEL = 'claude-test-model';
    const { MODEL } = require('../anthropicClient.js');
    expect(MODEL).toBe('claude-test-model');
    delete process.env.ANTHROPIC_MODEL;
  });
});

describe('parseJsonResponse', () => {
  test('parses plain JSON', () => {
    const result = parseJsonResponse('{"is_defect": true, "bug_id": "T-1"}');
    expect(result).toEqual({ is_defect: true, bug_id: 'T-1' });
  });

  test('strips ```json ... ``` fencing', () => {
    const fenced = '```json\n{"score": 3}\n```';
    expect(parseJsonResponse(fenced)).toEqual({ score: 3 });
  });

  test('strips ``` ... ``` fencing (no language tag)', () => {
    const fenced = '```\n{"score": 3}\n```';
    expect(parseJsonResponse(fenced)).toEqual({ score: 3 });
  });

  test('throws on malformed JSON', () => {
    expect(() => parseJsonResponse('not json at all')).toThrow(SyntaxError);
  });

  test('throws on empty string', () => {
    expect(() => parseJsonResponse('')).toThrow();
  });
});
