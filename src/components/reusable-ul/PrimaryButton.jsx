import styled from "styled-components";

export default function PrimaryButton({ label, Icon }) {
  return (
    <PrimaryButtonStyled >
      <span>{label}</span>
      {Icon && Icon}
    </PrimaryButtonStyled>
  )
}

const PrimaryButtonStyled = styled.button`

    width: 100%;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    white-space: nowrap;
    text-decoration: none;
    line-height: 1;
    padding: 18px 24px;
    border-radius: 5px;
    font-size: 15px;
    font-weight: 550;
    color: white;
    background-color: #ff9f1b;
    border: 1px solid #ff9f1b;
    cursor: pointer;

  .button-with-icon:hover:not(:disabled) {
    background-color: white;
    color: #ff9f1b;
  }

  .button-with-icon:active {
    background-color: #ff9f1b;
    color: white;
  }

  .button-with-icon:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;