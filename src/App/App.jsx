import './App.css';
import React from 'react';
import ParentChild from './ParentChild';
import Sibling from './Sibling';
import GlobalStore from './GlobalStore';

function App() {
  return (
    <div className="App">
      <header className="App-title">
        <h1>react-easyx 跨组件数据传递示例</h1>
        <p>三种常见通信方式：父子 props / 回调、兄弟状态提升、easyX 全局发布订阅</p>
      </header>
      <ParentChild />
      <Sibling />
      <GlobalStore />
    </div>
  );
}

export default App;
