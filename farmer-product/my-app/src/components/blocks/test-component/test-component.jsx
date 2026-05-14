import React, {useState} from "react";
import styled from "styled-components";

const Button = styled.button`
  background-color: red;
`;

function TestComponent () {
  return <Button>Привет я тестовый компонент реакт</Button>
}

export default TestComponent;