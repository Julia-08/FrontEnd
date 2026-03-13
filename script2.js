const formQuarto = document.getElementById("quartos");
const ApiURL1 = "http://localhost:5273/api/Quartos";
const apiURLHoteis = "http://localhost:5273/api/Hoteis";
const divquartos = document.getElementById("cards");

async function buscarQuartos() {
  try {
    const resposta = await fetch(ApiURL1);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status}`);
    }
    const dados = await resposta.json();
    divquartos.innerHTML = "";
    dados.forEach((dado) => {
      let quartos = document.createElement("div");
      quartos.classList.add("quartos");

      quartos.innerHTML = 
                `<p>tipo: ${dado.tipo} </p>
                   <p>preco: ${dado.preco} </p>
                   <p>nomeHotel: ${dado.nomeHotel}</p>`;

      divquartos.appendChild(quartos);
    });
  } catch (error) {
    console.log("Erro ao buscar os dados:", error);
  }
};

 async function buscarHoteis() {
    try{
        const response = await fetch(apiURLHoteis)
        if(!response.ok) throw new Error ("Falha ao carregar o instrutor");

        const dados = await response.json();
        console.log("Hoteis encontrados", dados)
        const selectHoteis = document.getElementById("hoteis")
        dados.forEach((dado) => {
            const option = document.createElement("option");
            option.value = dado.id;
            option.textContent = dado.nome;
            console.log(option)
            selectHoteis.appendChild(option);
        })

    } catch (error) {
        console.error(erro);
    }
}

async function cadastrarQuartos(event) {
  event.preventDefault();
  const preco = document.getElementById("preco").value;
  const tipo = document.getElementById("tipo").value;
  const hotelId = document.getElementById("hoteis").value;
  try {
    const resposta = await fetch(ApiURL1, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        tipo: tipo,
        preco: preco,
        hotelId: hotelId
      }),
    });
    console.log("Resposta da Api:", resposta);
    if (!resposta.ok) {
      throw new Error("Erro ao cadastrar o Instrutor");
    }
    // const dados = await resposta.json();
    formQuarto.reset();

    //console.log("Instrutor Cadastrado com sucesso", dados);
    await buscarQuartos();
  } catch (error) {
    console.log("Erro ao cadastrar o instrutor", error);
  }
}
formQuarto.addEventListener("submit", cadastrarQuartos);
buscarQuartos();
buscarHoteis();