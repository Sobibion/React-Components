# React Components Library - 前端组件封装库

## 项目简介
这是一个中级web前端工程师用于展示自己封装技术的开源项目。项目基于现代前端技术栈，专注于高质量、可复用的组件封装和数据可视化解决方案。

## 技术栈
- **React 18+** - 现代React框架
- **TypeScript** - 类型安全的JavaScript
- **Less** - CSS预处理器
- **Webpack/Vite** - 模块打包工具
- **Storybook** - 组件开发和文档工具
- **Jest + React Testing Library** - 单元测试

## 项目结构
```
src/
├── components/           # 通用组件库
│   ├── Form/            # 表单组件
│   ├── Input/           # 输入框组件
│   ├── Select/          # 选择器组件
│   ├── Navigation/      # 导航组件
│   ├── Breadcrumb/      # 面包屑组件
│   ├── Pagination/      # 分页组件
│   ├── Card/            # 卡片组件
│   ├── Skeleton/        # 骨架屏组件
│   ├── Button/          # 基础按钮组件
│   └── Modal/           # 弹窗模态框组件
├── charts/              # 可视化图表组件
│   ├── LineChart/       # 折线图
│   ├── BarChart/        # 柱状图
│   ├── PieChart/        # 饼图
│   ├── ScatterChart/    # 散点图
│   └── ComplexChart/    # 复合图表
├── hooks/               # 自定义Hook
├── utils/               # 工具函数
├── styles/              # 全局样式
├── types/               # TypeScript类型定义
└── stories/             # Storybook故事文件
```

## 主要功能模块

### 1. 可视化复杂图表技术
- **技术特点**：
  - 基于D3.js或ECharts的高性能图表库
  - 支持实时数据更新和动画效果
  - 响应式设计，适配移动端
  - 丰富的交互功能（缩放、拖拽、hover等）

- **图表类型**：
  - 基础图表：线图、柱图、饼图、散点图
  - 高级图表：K线图、雷达图、热力图、桑基图
  - 复合图表：双轴图、组合图表
  - 3D图表：立体柱图、3D饼图

### 2. 常用组件封装技术
- **Form表单组件**：
  - 支持多种验证规则
  - 动态表单项生成
  - 表单联动和条件显示
  - 支持嵌套表单和表单数组

- **Input输入框组件**：
  - 多种输入类型（文本、数字、密码、搜索）
  - 前后缀支持、清空功能
  - 输入限制和格式化
  - 防抖和节流优化

- **Select选择器组件**：
  - 单选/多选支持
  - 远程搜索和懒加载
  - 自定义选项模板
  - 虚拟滚动优化

- **Navigation导航组件**：
  - 水平/垂直导航
  - 多级菜单支持
  - 面包屑导航
  - 路由集成

- **Pagination分页组件**：
  - 多种分页样式
  - 跳页功能
  - 页码范围显示
  - 数据统计显示

- **Card卡片组件**：
  - 多种卡片样式
  - 可折叠卡片
  - 卡片操作按钮
  - 加载状态支持

- **Skeleton骨架屏组件**：
  - 多种骨架屏模板
  - 自定义骨架屏形状
  - 动画效果
  - 智能加载状态

- **Button按钮组件**：
  - 多种按钮类型和尺寸
  - 加载状态和禁用状态
  - 图标按钮支持
  - 防重复点击

- **Modal弹窗组件**：
  - 多种弹窗类型
  - 拖拽和缩放功能
  - 嵌套弹窗支持
  - 自定义动画效果

## 项目特色

### 🎯 高质量代码
- 100% TypeScript覆盖
- 完整的单元测试
- ESLint + Prettier代码规范
- 详细的注释和文档

### 🚀 性能优化
- 组件懒加载
- 虚拟滚动
- 防抖节流
- 内存泄漏防护

### 🎨 设计系统
- 统一的设计语言
- 主题定制支持
- 暗黑模式
- 响应式设计

### 🔧 开发体验
- Storybook组件预览
- 热更新开发
- 类型提示完善
- 错误边界处理

## 安装使用

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 启动Storybook
npm run storybook

# 运行测试
npm run test

# 构建生产版本
npm run build
```

## 使用示例

```tsx
import { Button, Modal, Chart } from './components';

// 基础按钮使用
<Button type="primary" size="large" onClick={handleClick}>
  确认
</Button>

// 图表组件使用
<Chart
  type="line"
  data={chartData}
  options={{
    responsive: true,
    animation: true
  }}
/>

// 弹窗组件使用
<Modal
  title="确认操作"
  visible={visible}
  onOk={handleOk}
  onCancel={handleCancel}
>
  <p>确定要执行此操作吗？</p>
</Modal>
```

## 开发计划

### 第一阶段 - 基础组件 (4周)
- [ ] 完成基础UI组件开发
- [ ] 建立组件测试框架
- [ ] 搭建Storybook文档系统

### 第二阶段 - 图表组件 (3周)
- [ ] 实现基础图表组件
- [ ] 开发复杂图表组件
- [ ] 优化图表性能

### 第三阶段 - 生态完善 (2周)
- [ ] 完善文档和示例
- [ ] 发布npm包
- [ ] 社区推广

## 贡献指南

1. Fork 项目
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 联系方式

- GitHub: [您的GitHub用户名]
- Email: [您的邮箱]
- 项目链接: [项目仓库地址]

---

*这个项目展示了前端工程师在组件封装、性能优化、工程化等方面的技术能力。*