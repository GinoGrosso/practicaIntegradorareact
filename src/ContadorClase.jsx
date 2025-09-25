
import React, { Component } from "react";
import { Container, Button, Count } from "./styles";

class ContadorClase extends Component {
  constructor(props) {
    super(props);
    this.state = { count: 0 };
  }

  incrementar = () => {
    this.setState({ count: this.state.count + 1 });
  }

  decrementar = () => {
    this.setState({ count: this.state.count - 1 });
  }

  render() {
    return (
      <Container>
        <Count>{this.state.count}</Count>
        <div>
          <Button onClick={this.incrementar}>+</Button>
          <Button onClick={this.decrementar}>-</Button>
        </div>
      </Container>
    );
  }
}

export default ContadorClase;
