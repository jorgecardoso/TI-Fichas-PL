var alunos = [
    {
        id:"123123",
        nome: "Ana",
        curso: "Informática",
        notas: [15, 16, 17]
    },
    {
        id: "12312",
        nome: "Pedro",
        curso: "Multimédia",
        notas: [17, 18, 19]
    }
]

let alunosLocalStorage = localStorage.getItem("bd_alunos");

if (alunosLocalStorage) {
    alunos = JSON.parse(alunosLocalStorage);
}




let formEl = document.querySelector("form");
formEl.addEventListener("submit", formSubmetido);

function formSubmetido(evt) {
    evt.preventDefault();

    let nome = document.querySelector("#nome").value;
    let curso = document.querySelector("#curso").value;
    let notas = document.querySelector("#notas").value;
    let id = document.querySelector("#id").value;

    let notasArray = notas.split(",");

    let notasNumeros = [];
    for (let i = 0; i < notasArray.length; i++) {
        notasNumeros[i] = Number(notasArray[i]);
    }

    console.log(nome, curso, notas);
    adicionaAluno({ id: id, nome: nome, curso: curso, notas: notasNumeros })

    console.log(alunos);

    mostraAlunosHTML();
}


function adicionaAluno(aluno) {
    alunos.push(aluno);

    localStorage.setItem("bd_alunos", JSON.stringify(alunos));
}

function removerAluno(i) {
    alunos.splice(i, 1);

    localStorage.setItem("bd_alunos", JSON.stringify(alunos));
}


function geraAlunoHTML(aluno) {

    let div = document.createElement("div");
    div.classList.add("aluno");

    div.dataset.id_aluno = aluno.id;

    //div.setAttribute("id_aluno", aluno.id);

    let h3 = document.createElement("h3");
    h3.innerText = aluno.nome;
    div.appendChild(h3);

    let pCurso = document.createElement("p");
    pCurso.innerText = aluno.curso;
    div.appendChild(pCurso);

    let pNotas = document.createElement("p");
    div.appendChild(pNotas);

    for (let i = 0; i < aluno.notas.length; i++) {
        let span = document.createElement("span");
        span.innerText = aluno.notas[i];

        pNotas.appendChild(span);
    }

    let apagarButton = document.createElement("button");
    apagarButton.innerText = "Apagar";
    apagarButton.addEventListener("click", umaFuncao);

    div.appendChild(apagarButton);
    return div;
}


function mostraAlunosHTML() {

    let listaAlunos = document.querySelector("#lista_alunos");
    listaAlunos.innerHTML = "";

    for (let i = 0; i < alunos.length; i++) {
        let alunoEl = geraAlunoHTML(alunos[i]);
        listaAlunos.appendChild(alunoEl);
    }
}

mostraAlunosHTML();

/*
let allButtons = document.querySelectorAll("#lista_alunos button");

for (let i = 0; i < allButtons.length; i++) {
    allButtons[i].addEventListener("click", umaFuncao);
}
*/

function umaFuncao() {
    console.log("Botao remover clicado.");
    
    let id_apagar = this.parentElement.dataset.id_aluno;
    
    //console.log(id_apagar);

    for (let i = 0; i < alunos.length; i++) {
       // console.log(alunos[i].id);

        if (alunos[i].id == id_apagar) {
            removerAluno(i);
            break;
        }
    }
    

    
    
    /*
    
    let cartoesAlunos = document.querySelectorAll("#lista_alunos .aluno");

    for (let i = 0; i < cartoesAlunos.length; i++)
    {
        if (this.parentElement == cartoesAlunos[i]) {
           removerAluno(i);
        }
    }*/

    mostraAlunosHTML();
}