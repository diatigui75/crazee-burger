import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import styled from "styled-components"
import { theme } from "../../../theme"


export default function LoginForm() {

    // États (state, données)
    const [inputValue, setInputValue] = useState("")
    const navigate = useNavigate()



    // Comportements

    const handleSubmit = (event) => {
        event.preventDefault()
        //  alert(`Bonjour, ${inputValue} `)
        setInputValue("")
        navigate(`/order/${inputValue}`)
    }

    const handleChange = (event) => {
        setInputValue(event.target.value)
    }

    const titreH2Style = { backgroundColor: "green", color: "white", fontSize: 20 }

    // Affichage (render)

    return (
        <LoginFormStyled action="submit" onSubmit={handleSubmit}>
            <div>
                <h1 >Bienvenue chez nous !</h1> <br />
                <h2 > Connectez-vous</h2>
            </div>
            <div >
                <input value={inputValue}
                    onChange={handleChange}
                    type="text"
                    placeholder="Entrez votre prénom"
                    required />
                <button type="submit">Accéder à votre espace</button>
            </div>
        </LoginFormStyled>
    )

}

const LoginFormStyled = styled.form`
    background: green;
`

