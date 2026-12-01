import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import OrderDetails from '../../components/OrderDetails';
import StatusBadge from '../../components/StatusBadge';
import userEvent from '@testing-library/user-event';

describe('OrderDetails', () => {
  let order;
  let props;

  beforeEach(() => {
    //Arrange
    order = {
      id: 'ORD-001',
      customer: 'Amara Okafor',
      email: 'amara.okafor@example.com',
      date: 'Nov 24, 2026',
      status: 'pending',
      paymentStatus: 'unpaid',
      paymentMethod: 'Bank transfer',
      items: [
        { id: 1, name: 'Classic Linen Shirt', quantity: 2, price: 18500 },
        { id: 2, name: 'Everyday Tote Bag', quantity: 1, price: 9500 },
      ],
    };

    const onProcessOrder = vi.fn();
    const onCancelOrder = vi.fn();
    const onCompleteOrder = vi.fn();
    const onMarkAsPaid = vi.fn();

    props = {
      order,
      onProcessOrder,
      onCancelOrder,
      onCompleteOrder,
      onMarkAsPaid,
    };
  });

  test('should render process order button for pending order', () => {
    //Act
    render(<OrderDetails {...props} />);

    //Assert
    expect(
      screen.getByRole('button', { name: /process order/i }),
    ).toBeInTheDocument();

    expect(
      screen.getByRole('button', { name: /cancel order/i }),
    ).toBeInTheDocument();

    expect(screen.getByText(/pending/i)).toBeInTheDocument();
  });

  test('should process order when process order button is clicked', async () => {
    //Arrange
    const user = userEvent.setup();

    //Act
    render(<OrderDetails {...props} />);

    await user.click(screen.getByRole('button', { name: /process order/i }));

    //Assert
    expect(props.onProcessOrder).toHaveBeenCalledTimes(1);
    expect(props.onProcessOrder).toHaveBeenCalledWith(order.id);
  });

  test('should show pending status badge for pending order', () => {
    //Act
    render(<StatusBadge status='pending' />);

    //Assert
    expect(screen.getByText(/pending/i)).toBeInTheDocument();
    expect(screen.getByText(/pending/i)).toHaveClass('status-badge');
    expect(screen.getByText(/pending/i)).toHaveClass('status-pending');
  });
});

//CI CD

//CONTINUOUS INTEGRATION AND CONTINUOUS DELIVERY (CI/CD) is a software development practice that emphasizes frequent integration of code changes into a shared repository, followed by automated testing and deployment. The goal of CI/CD is to improve software quality, reduce integration issues, and accelerate the delivery of new features and bug fixes.
