import React from 'react';
import Button from './components/Button';
import './styles/index.less';
import './App.less';

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>React Components Library</h1>
        <p>一个高质量的React组件库演示</p>
      </header>
      
      <main className="app-main">
        <section className="demo-section">
          <h2>Button 组件演示</h2>
          <div className="demo-grid">
            <div className="demo-row">
              <h3>基础按钮</h3>
              <div className="demo-buttons">
                <Button type="primary">Primary</Button>
                <Button type="secondary">Secondary</Button>
                <Button type="success">Success</Button>
                <Button type="warning">Warning</Button>
                <Button type="error">Error</Button>
                <Button type="info">Info</Button>
              </div>
            </div>
            
            <div className="demo-row">
              <h3>按钮变体</h3>
              <div className="demo-buttons">
                <Button variant="filled">Filled</Button>
                <Button variant="outlined">Outlined</Button>
                <Button variant="text">Text</Button>
                <Button variant="ghost">Ghost</Button>
              </div>
            </div>
            
            <div className="demo-row">
              <h3>按钮尺寸</h3>
              <div className="demo-buttons">
                <Button size="small">Small</Button>
                <Button size="medium">Medium</Button>
                <Button size="large">Large</Button>
              </div>
            </div>
            
            <div className="demo-row">
              <h3>按钮形状</h3>
              <div className="demo-buttons">
                <Button shape="default">Default</Button>
                <Button shape="round">Round</Button>
                <Button shape="circle">🚀</Button>
              </div>
            </div>
            
            <div className="demo-row">
              <h3>按钮状态</h3>
              <div className="demo-buttons">
                <Button loading>Loading</Button>
                <Button disabled>Disabled</Button>
                <Button block>Block Button</Button>
              </div>
            </div>
            
            <div className="demo-row">
              <h3>带图标按钮</h3>
              <div className="demo-buttons">
                <Button icon="🚀">Left Icon</Button>
                <Button icon="💾" iconPosition="right">Right Icon</Button>
                <Button icon="⭐" />
              </div>
            </div>
          </div>
        </section>
        
        <section className="demo-section">
          <h2>开发指南</h2>
          <ul>
            <li>所有组件都支持TypeScript</li>
            <li>使用Less进行样式管理</li>
            <li>支持主题定制</li>
            <li>包含完整的测试用例</li>
            <li>请运行 <code>npm run storybook</code> 查看完整的组件文档</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

export default App; 