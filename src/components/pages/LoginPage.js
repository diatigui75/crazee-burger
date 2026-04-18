import React from 'react'

export default function LoginPage() {

    // State (état, données)


    // Comportements


    // Affichage (render)
    return (
        <div><h1>Bienvenue chez nous ! </h1>
            <h2>Connectez-vous</h2>
            <form action="submit">
                <input type="text" placeholder="Entre votre prénom" />
                <button type="submit">Accéder à votre espace</button>
            </form>
        </div>
    )
}
