import React from 'react';
import { easyX, dispatch } from '../easyx';

// 发送方：普通组件，不接收任何 props，直接调用 dispatch 把数据写入全局状态
class Sender extends React.Component {
  state = { msg: '' };

  onChange = (e) => {
    this.setState({ msg: e.target.value });
  };

  broadcast = () => {
    dispatch({ globalMsg: this.state.msg === '' ? '（空消息）' : this.state.msg });
  };

  render() {
    return (
      <div className="demo-child">
        <p>全局发送方（不接收任何 props）</p>
        <input
          value={this.state.msg}
          onChange={this.onChange}
          placeholder="输入要广播的全局消息"
        />
        <button onClick={this.broadcast}>dispatch 广播 →</button>
      </div>
    );
  }
}

// 接收方：被 easyX 包裹后自动订阅全局状态；dispatch 合并状态后由 HOC 回灌 props 并刷新
class Receiver extends React.Component {
  render() {
    return (
      <div className="demo-child">
        <p>
          全局接收方（easyX 订阅）：
          <b>{this.props.globalMsg || '（还没收到全局消息）'}</b>
        </p>
      </div>
    );
  }
}

const EzReceiver = easyX(Receiver);

// 跨层级 / 任意位置：发送方与接收方之间没有父子、兄弟关系，靠 easyX 全局发布订阅通信
export default function GlobalStore() {
  return (
    <section className="panel">
      <h3>③ 跨层级 / 任意位置：easyX 全局发布订阅（无需共同父级中转）</h3>
      <div className="demo-siblings">
        <Sender />
        <EzReceiver />
      </div>
    </section>
  );
}
