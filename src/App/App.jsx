import './App.css';
import React from 'react';
import { easyX, dispatch } from '../easyx';

class Container extends React.Component {
  state = {}
  onClick = () => {
    this.props.onClick(this.props.title)
  }
  render() {
    return (
      <div className="Container" onClick={this.onClick}>
        {this.props.title}
      </div>
    );
  }
}

class ShareContainer extends React.Component {
  state = {
    name: '旧值'
  }
  onClick = () => {
    // dispatch({ title: 'easyX' })
    this.setState({ name: '新值' });
  }
  render() {
    console.log(this)
    debugger
    return (
      <div className="Container" onClick={this.onClick}>
        点我
        {this.state.name}
      </div>
    );
  }
}

const EContainer = easyX(ShareContainer);

function App() {
  return (
    <div className="App">
      <EContainer x={1}></EContainer>
      <Container></Container>
    </div>
  );
}

export default App;
