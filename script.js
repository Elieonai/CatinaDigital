
function salvarA() {
  const nome = document.getElementById('nomeAluno').value;
  const celular = document.getElementById('celularAluno').value;

  if (nome && celular) {
    localStorage.setItem('aluno', JSON.stringify({ nome, celular }));
    alert('✅ Dados do aluno salvos com sucesso!');
  } else {
    alert('⚠️ Preencha todos os campos do aluno.');
  }
}

function salvarV() {
  const nome = document.getElementById('nomeVendedor').value;
  const celular = document.getElementById('celularVendedor').value;

  if (nome && celular) {
    localStorage.setItem('vendedor', JSON.stringify({ nome, celular }));
    alert('✅ Dados do vendedor salvos com sucesso!');
  } else {
    alert('⚠️ Preencha todos os campos do vendedor.');
  }
}
window.addEventListener('DOMContentLoaded', () => {
  const aluno = JSON.parse(localStorage.getItem('aluno'));
  const vendedor = JSON.parse(localStorage.getItem('vendedor'));
  const info = document.getElementById('infoUsuario');

  if (info && aluno && vendedor) {
    info.textContent = `👩‍🎓 Aluno: ${aluno.nome} | 🧑‍💼 Vendedor: ${vendedor.nome}`;
  }

  começarCarrinho();
});

function começarCarrinho() {
  const botoes = document.querySelectorAll('.carrinho');
  const lista = document.querySelector('.lista');
  const totalTexto = document.querySelector('.Valor');
  let total = 0;

  botoes.forEach((botao) => {
    botao.addEventListener('click', (event) => {
      const produto = event.target.closest('.produto');
      const nome = produto.querySelector('h3').textContent;
      const preco = parseFloat(produto.querySelector('.preco').dataset.preco);

      const li = document.createElement('li');
      li.textContent = `${nome} - R$ ${preco.toFixed(2)}`;
      lista.appendChild(li);

      total += preco;
      totalTexto.textContent = `Total: R$ ${total.toFixed(2)}`;
    });
  });
}
const lista = document.querySelector('.lista');
const valorTotal = document.querySelector('.Valor');
const botaoLimpar = document.querySelector('.limpar');

botaoLimpar.addEventListener('click', () => {
  lista.innerHTML = ''; 
  valorTotal.textContent = 'Total: R$ 0,00'; 
});
function cadastrarAluno() {
  const nome = document.getElementById('nomeAluno').value;
  const celular = document.getElementById('celularAluno').value;
  const matricula = document.getElementById('matriculaAluno').value;

  if (nome && celular && matricula) {
    localStorage.setItem('aluno', JSON.stringify({ nome, celular, matricula }));
    alert('✅ Aluno cadastrado com sucesso!');
    window.location.href = 'index.html';
  } else {
    alert('⚠️ Preencha todos os campos do aluno.');
  }
}

function cadastrarVendedor() {
  const nome = document.getElementById('nomeVendedor').value;
  const senha = document.getElementById('senhaVendedor').value;

  if (nome && senha) {
    localStorage.setItem('vendedor', JSON.stringify({ nome, senha }));
    alert('✅ Vendedor cadastrado com sucesso!');
    window.location.href = 'index.html';
  } else {
    alert('⚠️ Preencha todos os campos do vendedor.');
  }
}

function loginAluno() {
  const nome = document.getElementById('loginNomeAluno').value;
  const matricula = document.getElementById('loginMatriculaAluno').value;
  const aluno = JSON.parse(localStorage.getItem('aluno'));

  if (aluno && aluno.nome === nome && aluno.matricula === matricula) {
    alert(`🎓 Bem-vindo, ${aluno.nome}!`);
    window.location.href = 'cardapio.html';
  } else {
    alert('❌ Nome ou matrícula incorretos!');
  }
}

function loginVendedor() {
  const nome = document.getElementById('loginNomeVendedor').value;
  const senha = document.getElementById('loginSenhaVendedor').value;
  const vendedor = JSON.parse(localStorage.getItem('vendedor'));

  if (vendedor && vendedor.nome === nome && vendedor.senha === senha) {
    alert(`🧾 Bem-vindo, ${vendedor.nome}!`);
    window.location.href = 'cadastro_produto.html';
  } else {
    alert('❌ Nome ou senha incorretos!');
  }
}

function cadastrarProduto() {
  const nome = document.getElementById('nomeProduto').value;
  const preco = document.getElementById('precoProduto').value;
  const lista = document.getElementById('listaProdutos');

  if (nome && preco) {
    const produto = { nome, preco: parseFloat(preco) };
    let produtos = JSON.parse(localStorage.getItem('produtos')) || [];
    produtos.push(produto);
    localStorage.setItem('produtos', JSON.stringify(produtos));

    const li = document.createElement('li');
    li.textContent = `${produto.nome} - R$ ${produto.preco.toFixed(2)}`;
    lista.appendChild(li);

    document.getElementById('formProduto').reset();
  } else {
    alert('⚠️ Preencha todos os campos do produto.');
  }
}

window.addEventListener('DOMContentLoaded', () => {
  const lista = document.getElementById('listaProdutos');
  if (lista) {
    const produtos = JSON.parse(localStorage.getItem('produtos')) || [];
    produtos.forEach(p => {
      const li = document.createElement('li');
      li.textContent = `${p.nome} - R$ ${p.preco.toFixed(2)}`;
      lista.appendChild(li);
    });
  }
});

