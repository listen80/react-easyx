# react-easyx

一个 React 小型**全局共享状态**实验：用一个 HOC（高阶组件）把组件订阅到全局状态，状态变化时所有已挂载组件同步刷新。基于 React 16 + react-scripts，无第三方状态管理库。

## 预览

<https://listen80.github.io/react-easyx/build/index.html>（构建产物在 `build/`；根路径为 README 介绍页）

## 核心思路

`src/easyx/index.js` 提供四个导出：

| 导出 | 说明 |
| --- | --- |
| `easyX(Component)` | HOC，把目标组件包装为 `EzXComponent`：挂载时把更新函数订阅到全局状态，卸载时移除订阅 |
| `dispatch(state)` | 合并全局状态并通知所有订阅组件刷新 |
| `merge(state)` | 仅合并状态，不触发刷新 |
| `getState()` | 读取当前全局状态 |

被包裹的组件在 `render` 时会拿到全局状态与 `props`；`dispatch` 后各订阅组件 `setState` 重新渲染。

## 目录结构

```
react-easyx/
├── src/
│   ├── easyx/index.js     # 全局状态 HOC（easyX / dispatch / merge / getState）
│   └── App/               # 示例组件与样式
├── public/
└── build/                  # 生产构建产物
```

## 本地运行

```bash
npm install

# 开发模式（react-scripts，端口 9005）
npm start

# 生产构建到 build/
npm run build
```

## 说明

学习型状态管理实验，用于理解 HOC、发布订阅与组件订阅卸载的基本写法；未引入 Redux / Context 等方案。
