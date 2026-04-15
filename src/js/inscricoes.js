let inscricoes = getData("inscricoes");
let usuarios = getData("usuarios");
let eventos = getData("eventos");

function carregarOpcoes() {
    const selectUsuario = document.getElementById("usuario");
    const selectEvento = document.getElementById("evento");

    usuarios.forEach(u => {
        selectUsuario.innerHTML += `<option value="${u.nome}">${u.nome}</option>`;
    });

    eventos.forEach(e => {
        selectEvento.innerHTML += `<option value="${e.titulo}">${e.titulo}</option>`;
    });
}

function render() {
    const lista = document.getElementById('lista');
    lista.innerHTML = "";

    inscricoes.forEach((insc, i) => {
        lista.innerHTML += `
            <div>
                ${insc.nomeUsuario} fará parte de: ${insc.tituloEvento}
                <button onclick="remover(${i})">X</button>
            </div>
        `;
    });
};

function remover(i) {
    inscricoes.splice(i, 1);
    saveData("inscricoes", inscricoes);
    render();
};

document.getElementById("form").addEventListener("submit", e => {
    e.preventDefault();
    const nomeUsuario = document.getElementById("usuario").value;
    const tituloEvento = document.getElementById("evento").value;

    inscricoes.push({ nomeUsuario, tituloEvento });
    saveData("inscricoes", inscricoes);

    // Reseta o form para a opção padrão
    e.target.reset();
    render();
});

carregarOpcoes();
render();

function getData(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
};

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
};