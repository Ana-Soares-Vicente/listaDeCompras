function Produto({ produto, removerProduto, toggleProduto }) {

  
  return (

    <li className="produto-item">

      <div className="produto-info">

     <span
  onClick={() => toggleProduto(produto.id)}
  style={{
    textDecoration:
      produto.concluida
        ? "line-through"
        : "none"
  }}
>
  {produto.titulo}
</span>


        <span className="produto-quantidade">
          Quantidade: {produto.quantidade}
        </span>


      </div>

      <button
        className="botao-remover"
        onClick={() => removerProduto(produto.id)}
      >
        X
      </button>

    </li>
  );
  
}

export default Produto;