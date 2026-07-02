import { useState, useEffect } from 'react';

function App() {

  const [lista, setLista] = useState(function() {
    const tarefasSalvas = JSON.parse(localStorage.getItem("tarefas"));
    return tarefasSalvas || [];
  });
  const [texto, setTexto] = useState("");

  function clicar() {
      setLista([...lista, texto]);
      setTexto("");
  }
  useEffect(function() {
            localStorage.setItem(
              "tarefas",
              JSON.stringify(lista)
            )
        }, [lista]);

  return (
   <>
   <h1>Olá, React!</h1>
   <input 
     type="text"
     value={texto} 
     onChange={function(evento) {
      setTexto(evento.target.value);
      }}/>
   <button onClick={clicar} >Clique aqui</button>
   <ul>
      {lista.map(function(tarefa, indice) {
        function remover(indiceParaRemover) {
          const novaLista = lista.filter(function(tarefa, indice) {
            return indice !== indiceParaRemover
          })
          setLista(novaLista);
        };
        return <li>{tarefa} <button onClick={function() {remover(indice);}}>❌</button></li>
        })}
        
   </ul>
   </>
  )


}

export default App
