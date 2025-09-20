import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Button from './Button';

describe('Button', () => {
  test('renders button with text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  test('applies correct classes for different variants', () => {
    const { rerender } = render(<Button variant="filled">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--filled');

    rerender(<Button variant="outlined">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--outlined');

    rerender(<Button variant="text">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--text');

    rerender(<Button variant="ghost">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--ghost');
  });

  test('applies correct classes for different sizes', () => {
    const { rerender } = render(<Button size="small">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--small');

    rerender(<Button size="medium">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--medium');

    rerender(<Button size="large">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--large');
  });

  test('applies correct classes for different types', () => {
    const { rerender } = render(<Button type="primary">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--primary');

    rerender(<Button type="secondary">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--secondary');

    rerender(<Button type="success">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--success');

    rerender(<Button type="warning">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--warning');

    rerender(<Button type="error">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--error');

    rerender(<Button type="info">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--info');
  });

  test('applies correct classes for different shapes', () => {
    const { rerender } = render(<Button shape="default">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--default');

    rerender(<Button shape="round">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--round');

    rerender(<Button shape="circle">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('btn--circle');
  });

  test('handles click events', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click me</Button>);
    
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('does not trigger click when disabled', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick} disabled>Click me</Button>);
    
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).not.toHaveBeenCalled();
  });

  test('does not trigger click when loading', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick} loading>Click me</Button>);
    
    fireEvent.click(screen.getByText('Click me'));
    expect(handleClick).not.toHaveBeenCalled();
  });

  test('shows loading state', () => {
    render(<Button loading>Loading</Button>);
    expect(screen.getByText('Loading')).toHaveClass('btn--loading');
    expect(document.querySelector('.btn__loading-icon')).toBeInTheDocument();
  });

  test('shows loading text when provided', () => {
    render(<Button loading loadingText="Please wait...">Button</Button>);
    expect(screen.getByText('Please wait...')).toBeInTheDocument();
  });

  test('shows disabled state', () => {
    render(<Button disabled>Disabled</Button>);
    expect(screen.getByText('Disabled')).toHaveClass('btn--disabled');
    expect(screen.getByText('Disabled')).toBeDisabled();
  });

  test('shows block button', () => {
    render(<Button block>Block Button</Button>);
    expect(screen.getByText('Block Button')).toHaveClass('btn--block');
  });

  test('renders with icon', () => {
    const icon = <span data-testid="icon">🚀</span>;
    render(<Button icon={icon}>Button with icon</Button>);
    
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByText('Button with icon')).toBeInTheDocument();
  });

  test('renders icon-only button', () => {
    const icon = <span data-testid="icon">🚀</span>;
    render(<Button icon={icon} />);
    
    expect(screen.getByTestId('icon')).toBeInTheDocument();
    expect(screen.getByRole('button')).toHaveClass('btn--icon-only');
  });

  test('renders icon on right side', () => {
    const icon = <span data-testid="icon">🚀</span>;
    render(<Button icon={icon} iconPosition="right">Button</Button>);
    
    expect(screen.getByRole('button')).toHaveClass('btn--icon-right');
  });

  test('sets correct HTML button type', () => {
    const { rerender } = render(<Button htmlType="submit">Submit</Button>);
    expect(screen.getByText('Submit')).toHaveAttribute('type', 'submit');

    rerender(<Button htmlType="reset">Reset</Button>);
    expect(screen.getByText('Reset')).toHaveAttribute('type', 'reset');
  });

  test('forwards ref to button element', () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Button</Button>);
    
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });

  test('applies custom className', () => {
    render(<Button className="custom-class">Button</Button>);
    expect(screen.getByText('Button')).toHaveClass('custom-class');
  });

  test('applies custom style', () => {
    render(<Button style={{ color: 'red' }}>Button</Button>);
    expect(screen.getByText('Button')).toHaveStyle({ color: 'red' });
  });
}); 