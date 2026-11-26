import { describe, expect, test } from 'vitest';

function addTwoNumbers(a, b) {
  return a + b;
}

function calculateTotal(price, quantity) {
  return price * quantity;
}

test('adds two numbers correctly', () => {
  // Arrange is determining your test data and setting up any necessary preconditions for the test. In this case, we are defining two numbers to add together.
  const num1 = 2;
  const num2 = 3;

  // Act is the step where you perform the action that you want to test. Here, we are calling the addTwoNumbers function with our test data.
  const result = addTwoNumbers(num1, num2);

  // Assert is where you check if the outcome of the action matches your expectations. We are using the expect function to assert that the result of adding num1 and num2 equals 5.

  expect(result).toBe(5);
});

describe('calculateTotal', () => {
  test('calculates total price correctly', () => {
    //Arrange

    const price = 200;
    const quantity = 5;

    //Act

    const result = calculateTotal(price, quantity);

    //Assert
    expect(result).toBe(1000);
  });

  test('does not run addition', () => {
    //Arrange

    const price = 200;
    const quantity = 5;

    //Act

    const result = calculateTotal(price, quantity);

    //Assert
    expect(result).toBe(1000);
    expect(result).not.toBe(205);
    expect(result).not.toBeLessThan(1000);
  });
});
