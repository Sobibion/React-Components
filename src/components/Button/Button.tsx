import React, { forwardRef, ButtonHTMLAttributes } from 'react';
import classNames from 'classnames';
import { BaseComponentProps, SizeType, ColorType, ShapeType, VariantType } from '../../types/component';
import './Button.less';

export interface ButtonProps extends BaseComponentProps, Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  /** 按钮类型 */
  type?: ColorType;
  /** 按钮变体 */
  variant?: VariantType;
  /** 按钮尺寸 */
  size?: SizeType;
  /** 按钮形状 */
  shape?: ShapeType;
  /** 是否禁用 */
  disabled?: boolean;
  /** 是否加载中 */
  loading?: boolean;
  /** 加载文本 */
  loadingText?: string;
  /** 是否块级按钮 */
  block?: boolean;
  /** 按钮HTML类型 */
  htmlType?: 'button' | 'submit' | 'reset';
  /** 图标 */
  icon?: React.ReactNode;
  /** 图标位置 */
  iconPosition?: 'left' | 'right';
  /** 点击事件 */
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(({
  type = 'primary',
  variant = 'filled',
  size = 'medium',
  shape = 'default',
  disabled = false,
  loading = false,
  loadingText,
  block = false,
  htmlType = 'button',
  icon,
  iconPosition = 'left',
  className,
  children,
  onClick,
  ...props
}, ref) => {
  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  };

  const buttonClasses = classNames(
    'btn',
    `btn--${type}`,
    `btn--${variant}`,
    `btn--${size}`,
    `btn--${shape}`,
    {
      'btn--disabled': disabled,
      'btn--loading': loading,
      'btn--block': block,
      'btn--icon-only': !children && icon,
      'btn--has-icon': icon,
      [`btn--icon-${iconPosition}`]: icon && children,
    },
    className
  );

  const renderIcon = () => {
    if (loading) {
      return <span className="btn__loading-icon" />;
    }
    return icon ? <span className="btn__icon">{icon}</span> : null;
  };

  const renderContent = () => {
    if (loading && loadingText) {
      return loadingText;
    }
    return children;
  };

  return (
    <button
      ref={ref}
      type={htmlType}
      className={buttonClasses}
      disabled={disabled || loading}
      onClick={handleClick}
      {...props}
    >
      {iconPosition === 'left' && renderIcon()}
      {renderContent() && <span className="btn__text">{renderContent()}</span>}
      {iconPosition === 'right' && renderIcon()}
    </button>
  );
});

Button.displayName = 'Button';

export default Button; 