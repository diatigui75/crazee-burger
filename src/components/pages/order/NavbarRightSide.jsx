import { Link } from "react-router-dom";
import styled from "styled-components";

export default function NavbarRightSide({ username }) {
    return (
        <NavbarRightSideStyled>
            <div className="right-side">
                Rigth
                <h1>Bonjour {username}</h1>
                <Link to="/">
                    <button>Déconnexion</button>
                </Link>
            </div>
        </NavbarRightSideStyled>
    )
}

const NavbarRightSideStyled = styled.div`
          background-color: purple;
       
`;


