// 1. Criar e Adicionar Pares Chave-Valor no Map
let livros = new Map();

function adicionarLivros() {
  const titulo1 = document.getElementById("titulo1").value;
  const autor1 = document.getElementById("autor1").value;

  const titulo2 = document.getElementById("titulo2").value;
  const autor2 = document.getElementById("autor2").value;

  const titulo3 = document.getElementById("titulo3").value;
  const autor3 = document.getElementById("autor3").value;

  livros.set(titulo1, autor1);
  livros.set(titulo2, autor2);
  livros.set(titulo3, autor3);

  exibir("Livros adicionados com sucesso!");
}

// 2. Acessar Valor no Map
function acessarAutor() {
  const tituloBusca = document.getElementById("buscaTitulo").value;

  if (livros.has(tituloBusca)) {
    const autor = livros.get(tituloBusca);
    exibir(`Autor de "${tituloBusca}": ${autor}`);
  } else {
    exibir(`Livro "${tituloBusca}" não encontrado.`);
  }
}

// 3. Iterar Sobre um Map
function iterarLivros() {
  let resultado = "Lista de livros:\n";
  for (let [titulo, autor] of livros) {
    resultado += `- ${titulo}: ${autor}\n`;
  }
  exibir(resultado);
}

// 4. Métodos size, delete, has
function manipularMap() {
  const livroParaRemover = document.getElementById("removerTitulo").value;
  const livroParaVerificar = document.getElementById("verificarTitulo").value;

  let resultado = `Total de livros: ${livros.size}\n`;

  if (livros.has(livroParaRemover)) {
    livros.delete(livroParaRemover);
    resultado += `Livro "${livroParaRemover}" removido com sucesso.\n`;
  } else {
    resultado += `Livro "${livroParaRemover}" não encontrado para remoção.\n`;
  }

  if (livros.has(livroParaVerificar)) {
    resultado += `✅ O livro "${livroParaVerificar}" está no Map.\n`;
  } else {
    resultado += `❌ O livro "${livroParaVerificar}" NÃO está no Map.\n`;
  }

  exibir(resultado);
}

// 5. Map com Tipos de Chaves Diferentes
function mapComTipos() {
  const colecao = new Map();
  const objeto = { id: 1 };

  colecao.set("nome", "Coleção Fantástica");
  colecao.set(2024, "Ano Atual");
  colecao.set(objeto, "Objeto como chave");

  let resultado = "Map com diferentes tipos de chaves:\n";
  for (let [chave, valor] of colecao) {
    resultado += `- Chave: ${chave} → Valor: ${valor}\n`;
  }

  exibir(resultado);
}

// Utilitário para exibir mensagens
function exibir(mensagem) {
  document.getElementById("saida").textContent = mensagem;
}
