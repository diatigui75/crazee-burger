import styled from "styled-components";

export default function Logo() {
    return (
        <LogoStyled>
            <h1>CRAZEE</h1>
            <img src="/images/logo-orange.png" alt="logo-crazee-burger" />
            <h1>BURGER</h1>
        </LogoStyled>
    )
}

const LogoStyled = styled.div`
  display: flex;
  align-items: center;
    gap: 10px;
  transform: scale(2.2); /* un peu moins gros = plus proche capture */

  h1 {
    margin: 0;
    color: #ffa01b;
    font-size: 40px;
    line-height: 1em;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 2px;
    font-family: "Amatic SC", cursive;
  }

  img {
    height: 60px;
    width: 85px;
    object-fit: contain;
  }
`;
