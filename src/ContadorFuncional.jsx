
import React, { useState } from "react";
import { Container, Button, Count } from "./styles";

function ContadorFuncional() {
  const [count, setCount] = useState(0);

  return (
    <Container>
      <Count>{count}</Count>
      <div>
        <Button onClick={() => setCount(count + 1)}>+</Button>
        <Button onClick={() => setCount(count - 1)}>-</Button>
      </div>
    </Container>
  );
}

export default ContadorFuncional;
