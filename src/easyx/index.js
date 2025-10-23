import React from 'react'
let state = {};
let handles = []
const merge = o => { state = Object.assign(state, o) }
const dispatch = o => { merge(o); handles.forEach(d => d()) }
const getState = () => state
const easyX = (o) => class EzXComponent extends React.Component {
  constructor(...props) {
    super(...props)
    handles.push(this.dispatch = () => { 
      console.log(this)
      debugger
      this.setState(state)
     })
  }
  componentWillUnmount() {
    handles.splice(handles.indexOf(this.dispatch), 1)
  }
  render() {
    return React.createElement(o, Object.assign({
      _eaxy: true
    }, state, this.props))
  }
}
export { dispatch, easyX, merge, getState }
