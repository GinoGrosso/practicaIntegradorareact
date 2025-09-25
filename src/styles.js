import styled from "styled-components";

export const Container = styled.div `
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 50px;
`;

export const CountWrapper = styled.div `
  width: 200px;   
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
`;

export const Count = styled.div `
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background-color: black; 
  color: white;            
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
`;

export const ButtonContainer = styled.div `
  width: 100%;
  position: absolute;
  bottom: 0;
  display: flex;
  justify-content: space-between;
  padding: 0 10px;
`;

export const Button = styled.button `
  width: 50px;
  height: 50px;
  border-radius: 50%;
  font-size: 24px;
  border: none;
  cursor: pointer;

  &.increment {
    background-color: black;  
    color: white;             
  }

  &.decrement {
    background-color: black;  
    color: white;             
  }
`;