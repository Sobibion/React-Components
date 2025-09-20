import type { Meta, StoryObj } from '@storybook/react';
import Button from './Button';

const meta: Meta<typeof Button> = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: '按钮组件支持多种样式、尺寸、状态和交互方式。'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'info'],
      description: '按钮类型'
    },
    variant: {
      control: 'select',
      options: ['filled', 'outlined', 'text', 'ghost'],
      description: '按钮变体'
    },
    size: {
      control: 'select',
      options: ['small', 'medium', 'large'],
      description: '按钮尺寸'
    },
    shape: {
      control: 'select',
      options: ['default', 'round', 'circle'],
      description: '按钮形状'
    },
    disabled: {
      control: 'boolean',
      description: '是否禁用'
    },
    loading: {
      control: 'boolean',
      description: '是否加载中'
    },
    block: {
      control: 'boolean',
      description: '是否块级按钮'
    },
    onClick: {
      action: 'clicked',
      description: '点击事件'
    }
  }
};

export default meta;
type Story = StoryObj<typeof meta>;

// 基础示例
export const Default: Story = {
  args: {
    children: '默认按钮',
  },
};

// 不同类型
export const Types: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button type="primary">Primary</Button>
      <Button type="secondary">Secondary</Button>
      <Button type="success">Success</Button>
      <Button type="warning">Warning</Button>
      <Button type="error">Error</Button>
      <Button type="info">Info</Button>
    </div>
  ),
};

// 不同变体
export const Variants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button variant="filled">Filled</Button>
      <Button variant="outlined">Outlined</Button>
      <Button variant="text">Text</Button>
      <Button variant="ghost">Ghost</Button>
    </div>
  ),
};

// 不同尺寸
export const Sizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
    </div>
  ),
};

// 不同形状
export const Shapes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
      <Button shape="default">Default</Button>
      <Button shape="round">Round</Button>
      <Button shape="circle">⭐</Button>
    </div>
  ),
};

// 加载状态
export const Loading: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button loading>Loading</Button>
      <Button loading loadingText="请稍等...">Custom Loading</Button>
      <Button loading variant="outlined">Loading Outlined</Button>
    </div>
  ),
};

// 禁用状态
export const Disabled: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button disabled>Disabled</Button>
      <Button disabled variant="outlined">Disabled Outlined</Button>
      <Button disabled variant="text">Disabled Text</Button>
    </div>
  ),
};

// 块级按钮
export const Block: Story = {
  render: () => (
    <div style={{ width: '300px' }}>
      <Button block>Block Button</Button>
    </div>
  ),
};

// 带图标
export const WithIcon: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button icon="🚀">Left Icon</Button>
      <Button icon="💾" iconPosition="right">Right Icon</Button>
      <Button icon="⭐" />
    </div>
  ),
};

// 组合示例
export const Combination: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button type="primary" size="large" shape="round">
        Primary Large Round
      </Button>
      <Button type="success" variant="outlined" icon="✓">
        Success Outlined
      </Button>
      <Button type="error" variant="ghost" size="small">
        Error Ghost Small
      </Button>
    </div>
  ),
};

// 所有变体组合
export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '12px' }}>
      {(['primary', 'secondary', 'success', 'warning', 'error', 'info'] as const).map(type => (
        ['filled', 'outlined', 'text', 'ghost'].map(variant => (
          <Button 
            key={`${type}-${variant}`}
            type={type}
            variant={variant as any}
            size="small"
          >
            {type}
          </Button>
        ))
      )).flat()}
    </div>
  ),
};

// 交互示例
export const Interactive: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <Button onClick={() => alert('Hello!')}>Click Me</Button>
      <Button htmlType="submit" type="success">Submit</Button>
      <Button htmlType="reset" type="secondary">Reset</Button>
    </div>
  ),
}; 