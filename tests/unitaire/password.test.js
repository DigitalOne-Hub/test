const { verifylength } = require('../../app');
const { PASSWORD_MIN_LENGTH } = require('../../patch');

describe('Function verifylength', () => {
  test("Doit retourner 'true'", () => {
    expect(verifylength('1'.repeat(PASSWORD_MIN_LENGTH))).toBe(true)
  })
  test("Doit retourner 'false'", () => {
    expect(verifylength('1'.repeat(PASSWORD_MIN_LENGTH - 1))).toBe(false)
  })
})