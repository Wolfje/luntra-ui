import { expect, test } from 'vitest'
import { sentenceCase } from './sentence-case'

test.each([
  ['AlertDialog', 'Alert dialog'],
  ['OTPField', 'OTP field'],
  ['Button', 'Button'],
])('%s reads as %s', (name, words) => {
  expect(sentenceCase(name)).toBe(words)
})
