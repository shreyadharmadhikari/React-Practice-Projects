import React from "react";

class First_class extends React.Component {
  constructor(props) {
    super(props);
    console.log("constructor");
    this.state = {
      name: this.props.name,
      count: 1,
      age: 23,
    };
  }

  componentDidMount(props) {
    console.log("Mounting successful!");
  }

  static getDerivedStateFromProps(props) {
    console.log("Mounting Method - 2");
    console.log("update method -1");
    return null;
  }

  render() {
    console.log("Mounting method - 3");
    console.log("update method -2");

    return (
      <>
        <h2>My name is: {this.state.name}</h2>
        <h2>Count: {this.state.count}</h2>
        <button onClick={() => this.setState({ count: this.state.count + 1 })}>
          Increment
        </button>
      </>
    );
  }

  shouldComponentUpdate(props) {
    console.log("update method -3");

    if (this.state.count >= 1) {
      return true;
    }
    return false;
  }

  componentDidUpdate(props) {
    console.log("update method -4");
  }

  componentWillUnmount(props, state) {
    console.log("componentWillUnmount...");
  }
}

export default First_class;
