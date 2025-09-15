import React, { useState, useEffect } from 'react';

//Functional component Contador
function Contador(){
  //state variable 'contador' initialized to 0
  const [contador, setContador] = useState(0);
  // useEffect with empty dependency array
  useEffect(() => {
    console.log('Componente Montado!');
  }, []);

  //useEffect with dependency array -> of state variable 'contador'
  //it will act as componentDidMount and componentDidUpdate
  useEffect(() => {
    document.title = `Contador: ${contador}`;
    console.log('Componente atualizado ou montado. Novo valor do contador:', contador);

    //funtion return (cleanup function)
    //similar behavior like componentWillUnmount (disassembly)
    return () => {
      console.log('Função de limpeza executada. O contador será removido ou .');
    };
  }, [contador]);

  //function to increment the counter
  const incrementar = () => {
    setContador(contador + 1);
  };
  //rendering the component
  return (
    <div>
      <h2>Contador: {contador}</h2>
      <button onClick={incrementar}>Incrementar</button>
    </div>
  );
}
//exporting the component 'Contador'
export default Contador;