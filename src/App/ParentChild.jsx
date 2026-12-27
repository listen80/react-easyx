import React from 'react';

// 子组件：通过 props 接收父组件下发的 name；通过回调 onSend 把输入回传给父组件
class Child extends React.Component {
  state = { input: '' };

  onInput = (e) => {
    this.setState({ input: e.target.value });
  };

  send = () => {
    this.props.onSend(this.state.input);
  };

  render() {
    return (
      <div className="demo-child">
        <p>
          子组件收到的 props：<b>{this.props.name}</b>
        </p>
        <input
          value={this.state.input}
          onChange={this.onInput}
          placeholder="输入后回传给父组件"
        />
        <button onClick={this.send}>上抛给父组件 ↑</button>
      </div>
    );
  }
}

// 父组件：本地状态经 props 向下传；接收子组件回调后更新本地状态，再下发回子组件
export default class ParentChild extends React.Component {
  state = {
    name: '初始值',
    fromChild: '（子组件还没回传）',
  };

  handleSend = (value) => {
    this.setState({ fromChild: value === '' ? '（空值）' : value });
  };

  render() {
    return (
      <section className="panel">
        <h3>① 父子组件：props 向下传值，回调函数向上抛值</h3>
        <div className="demo-parent">
          <p>
            父组件状态：<b>{this.state.name}</b>
            　子组件回传：<b>{this.state.fromChild}</b>
          </p>
          <Child name={this.state.name} onSend={this.handleSend} />
        </div>
      </section>
    );
  }
}
