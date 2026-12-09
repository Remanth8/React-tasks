
import React, { Component } from "react";
import "./StateEx.css";

export default class StateEx extends Component {
  constructor(props) {
    super(props);

    this.state = {
      count: 0,
    };
  }

  handleIncrement = () => {
    this.setState((prev) => ({
      count: prev.count + 1,
    }));
  };

  handleDecrement = () => {
    if (this.state.count > 0) {
      this.setState((prev) => ({
        count: prev.count - 1,
      }));
    }
  };

  handleReset = () => {
    this.setState({
      count: 0,
    });
  };

  render() {
    const { count } = this.state;

    return (
      <div className="container">
        <div className="heading">STATE TASK USING CLASS COMPONENT</div>
        <div className="title">Counter Application</div>
        <div className="label">Current Count</div>
        <div className="count" key={count}>{count}</div>

        <button className="button increment" onClick={this.handleIncrement}> Increment</button>
        <button className="button decrement" onClick={this.handleDecrement} disabled={count === 0} >Decrement</button>
        <button className="button reset" onClick={this.handleReset}>Reset</button>
      </div>
    );
  }
}
