function capDado() {
    let inputCep = document.getElementById("cep").value
    buscarCEP(inputCep);
}

async function buscarCEP(inputCep){
    let dados = await fetch(`https://viacep.com.br/ws/${inputCep}/json/`)
    .then(response => response.json())
    console.log(dados);
    dadosTela(dados)
}

function dadosTela(dados){
    document.getElementById("estado").value = dados.uf
    document.getElementById("cidade").value = dados.localidade
    document.getElementById("bairro").value = dados.bairro
    document.getElementById("endereco").value = dados.logradouro
}

