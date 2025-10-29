// module.test.js
import mut from './module.js'; // MUT = Module Under Test

test('Testing sum -- success', () => {
  const expected = 30;
  const got = mut.sum(12, 18);
  expect(got).toBe(expected);
});

//Test for Division
//Division by zero with a positive number
test('Testing div -- success', () => {
  const expected = Infinity;
  const got = mut.div(12, 0);
  expect(got).toBe(expected);
});

//Division by zero with a negative number
test('Testing div -- success', () => {
  const expected = -Infinity;
  const got = mut.div(-1, 0);
  expect(got).toBe(expected);
});

//Division zero by zero
test('Testing div -- success', () => {
  const expected = NaN;
  const got = mut.div(0, 0);
  expect(got).toBe(expected);
});

//Divison infinity by infinity
test('Testing div -- success', () => {
  const expected = NaN;
  const got = mut.div(Infinity, Infinity);
  expect(got).toBe(expected);
});

//Division zero by Infinity
test('Testing div -- success', () => {
  const expected = 0;
  const got = mut.div(0, Infinity);
  expect(got).toBe(expected);
});

//Division Infinity by zero
test('Testing div -- success', () => {
  const expected = Infinity;
  const got = mut.div(Infinity, 0);
  expect(got).toBe(expected);
});

//Test for containsNumbers
//Send numbers rather than text
test('Testing containsNumbers -- success', () => {
  const expected = false;
  const got = mut.containsNumbers(1245);
  expect(got).toBe(expected);
});

//Sends NAN rather than text
test('Testing containsNumbers -- success', () => {
  const expected = false;
  const got = mut.containsNumbers("NAN");
  expect(got).toBe(expected);
});

//Sends a spcae This is the bug
test('Testing containsNumbers -- success', () => {
  const expected = true;
  const got = mut.containsNumbers(' ');
  expect(got).toBe(expected);
});