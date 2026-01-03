// Componente: Bloco isolado de HTML, CSS ou JS, o qual não interfere no restante da aplicação
// Propriedade: Informações que um compontente pai passa para um componente filho
// Estado: Informações mantidas pelo componente (Lembrar: Imutabilidade)

import React, { useState } from 'react';

function App() {
    const [counter, setCounter] = useState(0)

    function IncrementCounter() {
        setCounter(counter + 1)
    }

    return (
        <>
            <h1>Contador: {counter}</h1>
            <button onClick={IncrementCounter}>Incrementar</button>
        </>
    );
}

export default App;
