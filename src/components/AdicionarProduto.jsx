import { useState } from "react";

import PropTypes from "prop-types";

AdicionarProduto.propTypes = {
  onAdicionarProduto: PropTypes.func.isRequired
};

function AdicionarProduto({ onAdicionarProduto }) {

  const [titulo, setTitulo] = useState('');
  const [quantidade, setQuantidade] = useState('');

function AdicionarProdutoClick() {

  if (
    titulo.trim() === "" ||
    quantidade.trim() === ""
  ) {

    alert("preencha o produto e a quantidade");

    return;
  }

  if (
    quantidade <= 0 
  ) {
    alert("Informe uma quantidade maior que 0");

    return;
  }
  

  onAdicionarProduto(
    titulo,
    parseInt(quantidade)
  );

  setTitulo("");
  setQuantidade("");
}
  return (

    <div className="input-formulario">

      <input
        type="text"
        placeholder="digite o nome do produto"
        value={titulo}
        onChange={(e) => setTitulo(e.target.value)}
      />

      <input
        type="number"
        placeholder="digite a quantidade do produto"
        value={quantidade}
        onChange={(e) => setQuantidade(e.target.value)}
      />

      <button onClick={AdicionarProdutoClick}>
        Adicionar
      </button>

    </div>
  );
}

export default AdicionarProduto;