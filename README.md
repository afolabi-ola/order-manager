# Orderly — Order Management UI

A small Vite + React UI prepared for a `useReducer` lesson.

## Setup

```bash
npm install
npm run dev
```

## Files to replace/add

Copy the `src` folder into your existing Vite React project, replacing `App.jsx` and `index.css`, and adding the `components` and `data` folders.

No additional packages are required.

## Teaching notes

- `initialOrders` is mock data.
- Selecting an order and creating an order currently use `useState` in `App.jsx`.
- Dashboard statistics are derived from the orders array.
- The Create order button opens a controlled form modal and adds a new pending, unpaid order to the list.
- The order lifecycle action buttons are intentionally disabled. Implementing those transitions is reserved for the class.
- The next teaching step is to move `orders` and `selectedOrderId` into a reducer-managed state object, then implement the action cases.


Component testing verifies that an individual React component renders and behaves properly in isolation, while interaction testing verifies how components respond to real user events (clicks, typing) and communicate with each other

npm install -D @testing-library/react @testing-library/user-event @testing-library/jest-dom jsdom