# react-easyx

一个 React **跨组件数据传递**教学示例：用三种最常见的通信方式讲清父子、兄弟、跨层级/任意位置组件之间如何传值；其中第三种用一个 HOC（高阶组件）把组件订阅到全局状态，状态变化时所有订阅组件同步刷新。基于 React 16 + Create React App 5（craco 覆写 webpack），React / ReactDOM 经 jsDelivr CDN 外链、不打进 bundle，无第三方状态管理库。

## 预览

<https://listen80.github.io/react-easyx/build/index.html>（构建产物在 `build/`）

## 三种通信示例

页面按上到下三个面板，分别对应一种通信方式，组件与数据流如下：

| 通信方式 | 示例组件 | 数据流 | 适用场景 |
| --- | --- | --- | --- |
| ① 父子组件 | `src/App/ParentChild.jsx` | 父组件本地状态经 **props**（`name`）向下传给子组件；子组件经回调 **`onSend`** 把输入上抛给父组件，父组件更新后再下发回显 | 有明确父子层级、数据只在这一条链路上流转 |
| ② 兄弟组件 | `src/App/Sibling.jsx` | 状态**提升到共同父级**；兄弟 A 调父级传入的 `onPlus` 通知父组件，父级计数更新后，兄弟 B 经 props 读到新值；A、B 互不直接通信 | 平级组件要共享数据，借共同父级做中转 |
| ③ 跨层级 / 任意位置 | `src/App/GlobalStore.jsx` | 发送方是普通组件，不接收 props，直接 `dispatch({ globalMsg })` 写入全局状态；接收方被 `easyX(Receiver)` 包裹后自动订阅，状态变化由 HOC 回灌 props 并刷新。两者之间无父子/兄弟关系 | 层级很深、位置分散、不想层层透传 props（props drilling）时 |

## 全局状态核心（easyX）

`src/easyx/index.js` 提供四个导出：

| 导出 | 说明 |
| --- | --- |
| `easyX(Component)` | HOC，把目标组件包装为 `EzXComponent`：挂载时把更新函数订阅到全局状态，卸载时移除订阅 |
| `dispatch(state)` | 合并全局状态并通知所有订阅组件刷新 |
| `merge(state)` | 仅合并状态，不触发刷新 |
| `getState()` | 读取当前全局状态 |

被包裹的组件在 `render` 时会拿到全局状态与 `props`；`dispatch` 后各订阅组件 `setState` 重新渲染。

## 构建与外链（externals）

保留 CRA5（react-scripts）默认链路，用 `@craco/craco` 覆写 webpack：

- `craco.config.js`：`webpackConfig.externals = { react: 'React', 'react-dom': 'ReactDOM' }`，把 React / ReactDOM 设为外部全局，不再打进 bundle。
- `public/index.html`：用 jsDelivr 加载 React 16.14.0 / react-dom 16.14.0 的 UMD 生产包，在业务 bundle 之前提供全局 `React` / `ReactDOM`。
- 构建产物里只含业务代码（gzip 约 2 kB），React 运行时由 CDN 提供。

## 目录结构

```
react-easyx/
├── craco.config.js           # craco webpack 覆写：React/react-dom externals 外链
├── src/
│   ├── easyx/index.js        # 全局状态 HOC（easyX / dispatch / merge / getState）
│   └── App/
│       ├── App.jsx           # 组合三个示例面板
│       ├── ParentChild.jsx   # ① 父子：props 向下 + 回调向上
│       ├── Sibling.jsx       # ② 兄弟：状态提升到共同父级
│       ├── GlobalStore.jsx   # ③ 跨层级：easyX 全局发布订阅
│       └── App.css           # 面板样式
├── public/
└── build/                    # 生产构建产物
```

## 本地运行

```bash
npm install

# 开发模式（craco，端口 9005）
npm start

# 生产构建到 build/（React/react-dom 外链 CDN）
npm run build

# 单元测试
npm test
```

## 说明

学习型示例，用于理解 props 透传、状态提升、HOC、发布订阅与组件订阅卸载的基本写法；未引入 Redux / Context 等方案。
