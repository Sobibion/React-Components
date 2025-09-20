import { ReactNode, CSSProperties } from 'react';

// 通用组件属性
export interface BaseComponentProps {
  /** 组件类名 */
  className?: string;
  /** 组件样式 */
  style?: CSSProperties;
  /** 子元素 */
  children?: ReactNode;
  /** 测试ID */
  'data-testid'?: string;
}

// 尺寸类型
export type SizeType = 'small' | 'medium' | 'large';

// 颜色类型
export type ColorType = 'primary' | 'secondary' | 'success' | 'warning' | 'error' | 'info';

// 形状类型
export type ShapeType = 'default' | 'round' | 'circle';

// 变体类型
export type VariantType = 'filled' | 'outlined' | 'text' | 'ghost';

// 加载状态
export interface LoadingState {
  loading?: boolean;
  loadingText?: string;
} 