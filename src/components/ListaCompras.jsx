import {useState, useEffect} from "react";
import AdicionarProduto from "./AdicionarProduto";
import Produto from "./Produto";
import '../styles/global.css';

function ListaCompras() {

  const [filtro, setFiltro] = useState("todos");
   const [produtos, setProdutos] = useState(
    JSON.parse(localStorage.getItem("produtos")) || [],
   );

  useEffect(() => {
    localStorage.setItem(
      "produtos",
       JSON.stringify(produtos)
      );

  }, [produtos]);

  //function para remover o produto
function removerProduto(produtoId) {

 const novaLista= produtos.filter(
  (produto) => produto.id !== produtoId
);
    setProdutos(novaLista);
}

function toggleProduto(produtoId) {

  const novosProdutos = produtos.map((produto) => {

    if (produto.id === produtoId) {

      return {
        ...produto,
        concluida: !produto.concluida
      };
    }

    return produto;
  });

  setProdutos(novosProdutos);
}

//function para adicionar produto 
function adicionarProduto(produto, quantidade) {
  
    const novoProduto = {
      id: Math.random(),
      titulo: produto,
      quantidade: quantidade,
      concluida: false
    };

    setProdutos([...produtos, novoProduto])
}

  return (

    <div className="container-lista">

        <h1 className="titulo-lista">LISTA DE COMPRAS</h1>

<div className="container-formulario">
      <AdicionarProduto
        onAdicionarProduto={adicionarProduto}
      />

</div>


<div className="container-filtros">

  <button onClick={() => setFiltro("todos")}>
    Todos
  </button>

  <button onClick={() => setFiltro("pendentes")}>
    Pendentes
  </button>

  <button onClick={() => setFiltro("comprados")}>
    Comprados
  </button>

</div>

    {produtos.length === 0 ? (
        <p className="mensagem-vazia">Nenhum produto no carrinho!</p>

   ) : (

        <ul className="lista-produtos">

  {produtos

    .filter((produto) => {

      if (filtro === "pendentes") {
        return !produto.concluida;
      }

      if (filtro === "comprados") {
        return produto.concluida;
      }

      return true;
    })

    .map((produto) => (

     <Produto
    key={produto.id}
    produto={produto}
    removerProduto={removerProduto}
    toggleProduto={toggleProduto}
    />
    ))}

</ul>
   )}

</div>
);
}

export default ListaCompras;