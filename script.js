// Captura os elementos da tela
const inputTarefa = document.getElementById('nova-tarefa');
const listaTarefas = document.getElementById('lista-tarefas');

// Função para adicionar uma nova tarefa
function adicionarTarefa() {
    const textoTarefa = inputTarefa.value;

    // Verifica se o campo está vazio
    if (textoTarefa === '') {
        alert('Por favor, digite uma tarefa!');
        return;
    }

    // Cria o elemento de lista (li)
    const li = document.createElement('li');
    li.innerText = textoTarefa;

    // Cria o botão de remover
    const btnRemover = document.createElement('button');
    btnRemover.innerText = 'X';
    btnRemover.classList.add('btn-remover');
    
    // Adiciona a ação de remover a tarefa quando clicar no botão X
    btnRemover.onclick = function() {
        listaTarefas.removeChild(li);
    };

    // Junta o botão dentro do item da lista
    li.appendChild(btnRemover);

    // Adiciona o item pronto na lista principal
    listaTarefas.appendChild(li);

    // Limpa o campo de texto após adicionar
    inputTarefa.value = '';
}