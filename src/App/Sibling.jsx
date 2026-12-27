import React from 'react';

// 兄弟 A：不直接认识兄弟 B，只调用父组件传入的 onPlus 通知父级
class SiblingA extends React.Component {
  render() {
    return (
      <div className="demo-child">
        <p>兄弟 A（当前计数：{this.props.count}）</p>
        <button onClick={this.props.onPlus}>+1（通知父组件）</button>
      </div>
    );
  }
}

// 兄弟 B：只从父组件 props 读取计数，A 改父级状态后 B 自动刷新
class SiblingB extends React.Component {
  render() {
    return (
      <div className="demo-child">
        <p>
          兄弟 B 读到的计数：<b>{this.props.count}</b>
        </p>
      </div>
    );
  }
}

// 共同父组件：把计数状态提升到这里，两个兄弟都通过 props 与父级通信，互不知情
export default class Sibling extends React.Component {
  state = { count: 0 };

  plus = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <section className="panel">
        <h3>② 兄弟组件：状态提升到共同父级，经父组件中转</h3>
        <div className="demo-siblings">
          <SiblingA count={this.state.count} onPlus={this.plus} />
          <SiblingB count={this.state.count} />
        </div>
      </section>
    );
  }
}
