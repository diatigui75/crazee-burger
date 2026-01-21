import styled from "styled-components";

export default function Input({ value, onChange, Icon, ...extraProps }) {
    return (
        <InputStyled className="input-with-icon">
            {Icon}
            <input
                type="text"
                value={value}
                onChange={onChange}
                {...extraProps}
            />
        </InputStyled>
    )
}

const InputStyled = styled.div`
  background-color: #fff;
  border-radius: 5px;
  display: flex;
  align-items: center;
  padding: 18px 24px;
  margin: 18px 0;
  border: 2px solid transparent;

  input {
    border: none;
    outline: none;
    box-shadow: none;
    font-size: 15px;
    color: #17161a;
  }

  input:focus {
    outline: none;
    box-shadow: none;
  }

  ::placeholder {
    color: #827575;
    font-size: 15px;
  }

  .icon {
    font-size: 15px;
    margin-right: 8px;
    color: #93a2b1;
  }
`
