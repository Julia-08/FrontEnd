const formCadastro = document.getElementById("informacoes");
const apiURL = "http://localhost:5273/api/Hoteis";
const divCards = document.getElementById("cards");

async function buscarHoteis() {
  try {
    const resposta = await fetch(apiURL);
    if (!resposta.ok) {
      throw new Error(`Erro HTTP: ${resposta.status} `);
    }
    const dados = await resposta.json();
    divCards.innerHTML = "";

    dados.forEach((dado) => {
      // criar elementos HTML para exibir os dados
      let card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `<h2>${dado.nome}</h2>
    <p>Numeros de Estrelas: ${"⭐".repeat(dado.qtdEstrelas)}</p>
    <button onclick="mostrarDetalhes(${dado.id})">Ver Detalhes</button>
    <div id ="detalhes_hotel_${dado.id}" style="display: none" </div>;`;
      divCards.appendChild(card);
    });
  } catch (error) {
    console.log("Error ao buscar os dados:", error);
  }
}

async function cadastrarHoteis(event) {
    event.preventDefault();
    const nome = document.getElementById("nome").value;
   /*  const cidade = document.getElementById("cidade").value; */
    const qtdEstrelas = document.getElementById("qtasEstrelas").value;
    try{
        const resposta = await fetch(apiURL,{
            method: "POST",
            headers: {
                "Content-Type" : "application/json"
            },
            body: JSON.stringify({
                nome : nome,
                qtdEstrelas: qtdEstrelas                
            })
        });
        console.log("Resposta da Api:", resposta);
        if(!resposta.ok){
            throw new Error("Erro ao cadastrar o Instrutor");
        }
       // const dados = await resposta.json();
        formCadastro.reset();

        //console.log("Instrutor Cadastrado com sucesso", dados);
        await buscarHoteis();
    } catch(error){
        console.log("Erro ao cadastrar o instrutor", error);
    }
}

formCadastro.addEventListener("submit", cadastrarHoteis);
buscarHoteis();

async function mostrarDetalhes(hotelId) { 
  const detalhesDiv = document.getElementById(`detalhes_hotel_${hotelId}`);
  if (detalhesDiv.style.display === "none") {
    detalhesDiv.style.display = "block";
    mostrarQuartos(hotelId);
  } else {
    detalhesDiv.style.display = "none"; 
    detalhesDiv.innerHTML = "" ; // limpa os detalhes para evitar duplicação
  }
}

async function mostrarQuartos(hotelId) {
 try {
  console.log("IDDDD", hotelId)
  const response = await fetch(`${apiURL}/${hotelId}`);
  if (response.ok) {
    const hotel = await response.json();
    console.log("quartos: ", hotel.quartos);
    const detalhesDiv = document.getElementById(`detalhes_hotel_${hotelId}`);
    let quartosHTML = "<h4>Quartos:</h4>";
    hotel.quartos.forEach((quarto) => {
      quartosHTML += `<di class = "quarto-card" >
                      <h5> Tipo: ${quarto.tipo}</h5>
                      <p> Preço: R${quarto.preco}</p>
                      </div>`;
    });
    detalhesDiv.innerHTML += quartosHTML;
  }
 }catch (error) {
  console.error("Erro ao carregar quantos:" , error);
 }
}