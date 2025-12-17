let totalGasto = 0;

const botao = document.getElementById('btnAdicionar');
const lista = document.getElementById('listaGastos');

botao.addEventListener('click', adicionarGasto);

function adicionarGasto() {
    const descricaoInput = document.getElementById('descricao');
    const valorInput = document.getElementById('valor');

    const descricao = descricaoInput.value.trim();
    const valor = parseFloat(valorInput.value);

    if (descricao === '' || isNaN(valor) || valor <= 0) {
        alert('Erro: informe uma descrição e um valor maior que zero.');
        return;
    }

    totalGasto += valor;

    const item = document.createElement('li');
    item.textContent = `${descricao} - R$ ${valor.toFixed(2)}`;
    lista.appendChild(item);

    document.getElementById('total').textContent = totalGasto.toFixed(2);

    descricaoInput.value = '';
    valorInput.value = '';
}
