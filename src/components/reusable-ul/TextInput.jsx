import React from "react";
import styled from "styled-components";

export default function TextInput({ value, onChange, Icon, ...extraProps }) {
  return (
    <InputStyled>
      {Icon && Icon}
      <input
        type="text"
        onChange={onChange}
        {...extraProps}
      />
    </InputStyled>
  );
}

const InputStyled = styled.div`
  background-color: #fff;
  border-radius: 5px;
  display: flex;
  align-items: center;
  padding: 18px 24px;
  margin: 18px 0;
  border: 2px solid transparent;
  gap: 8px;
  min-width: 50px;

  input {
    border: none;
    outline: none;
    box-shadow: none;
    font-size: 15px;
    color: #17161a;
  }

  input:focus {
    border: 2px solid #007bff;
    border-radius: 5px;
  
  }

  ::placeholder {
    color: #827575;
    font-size: 15px;
  }

  .icon {
    font-size: 20px;
    margin-right: 8px;
    color: #93a2b1;
  }
`;
