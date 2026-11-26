import { beforeEach, describe, expect, test } from 'vitest';
import { reducer, initialState } from '../reducers/reducer';

// describe('reducer', () => {
//   test('process a pending order successfully', () => {
//     //Arrange
//     const pendingOrder = { id: '1', status: 'pending', items: [] };

//     const state = {
//       ...initialState,
//       orders: [pendingOrder],
//       selectedOrderId: pendingOrder.id,
//     };

//     //Act
//     const result = reducer(state, {
//       type: 'PROCESS_ORDER',
//       payload: pendingOrder.id,
//     });

//     //Assert
//     expect(
//       result.orders.find((order) => order.id === pendingOrder.id).status,
//     ).toBe('processing');
//   });

//   test('processing an order does not mutate the original state', () => {
//     //Arrange
//     const pendingOrder = { id: '1', status: 'pending', items: [] };

//     const state = {
//       ...initialState,
//       orders: [pendingOrder],
//       selectedOrderId: pendingOrder.id,
//     };

//     //Act
//     const result = reducer(state, {
//       type: 'PROCESS_ORDER',
//       payload: pendingOrder.id,
//     });

//     //Assert
//     expect(result).not.toBe(state);
//     expect(result.orders).not.toBe(state.orders);
//   });

//   test('does not process a completed order', () => {
//     //Arrange
//     const completedOrder = { id: '1', status: 'completed', items: [] };

//     const state = {
//       ...initialState,
//       orders: [completedOrder],
//       selectedOrderId: completedOrder.id,
//     };

//     //Act
//     const result = reducer(state, {
//       type: 'PROCESS_ORDER',
//       payload: completedOrder.id,
//     });

//     //Assert
//     expect(
//       result.orders.find((order) => order.id === completedOrder.id).status,
//     ).toBe('completed');
//     expect(
//       result.orders.find((order) => order.id === completedOrder.id).status,
//     ).not.toBe('processing');
//     expect(result.error).toBe('Only pending orders can be processed.');
//   });
// });

describe('reducer', () => {
  //Arrange
  let state;
  let pendingOrder;

  beforeEach(() => {
    pendingOrder = { id: '1', status: 'pending', items: [] };

    state = {
      ...initialState,
      orders: [pendingOrder],
      selectedOrderId: pendingOrder.id,
    };
  });

  test('process a pending order successfully', () => {
    //Act
    const result = reducer(state, {
      type: 'PROCESS_ORDER',
      payload: pendingOrder.id,
    });

    //Assert
    expect(
      result.orders.find((order) => order.id === pendingOrder.id).status,
    ).toBe('processing');
  });

  test('processing an order does not mutate the original state', () => {
    //Act
    const result = reducer(state, {
      type: 'PROCESS_ORDER',
      payload: pendingOrder.id,
    });

    //Assert
    expect(result).not.toBe(state);
    expect(result.orders).not.toBe(state.orders);
  });

  test('does not process a completed order', () => {
    //Arrange
    const completedOrder = { id: '1', status: 'completed', items: [] };

    const completedState = {
      ...initialState,
      orders: [completedOrder],
      selectedOrderId: completedOrder.id,
    };

    //Act
    const result = reducer(completedState, {
      type: 'PROCESS_ORDER',
      payload: completedOrder.id,
    });

    //Assert
    expect(
      result.orders.find((order) => order.id === completedOrder.id).status,
    ).toBe('completed');
    expect(
      result.orders.find((order) => order.id === completedOrder.id).status,
    ).not.toBe('processing');
    expect(result.error).toBe('Only pending orders can be processed.');
  });
});

//NOTE

/*1. toBe()

Checks strict equality, including primitive values and object references.

2. toEqual()

Checks whether objects or arrays have equivalent contents.

3. toBeTruthy()

Checks whether a value is truthy.

4. toBeFalsy()

Checks whether a value is falsy.

5. toContain()

Checks whether an array or string contains a particular value.

6. not.toBe()
Checks that two values are not strictly equal.

7. toHaveLength()
Checks the length of an array or string.

NOTE: toBe() asks whether they are the same; toEqual() asks whether they contain equivalent data.


*/
