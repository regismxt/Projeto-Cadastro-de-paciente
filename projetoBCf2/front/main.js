let contract;
let accounts;

async function init() {
  if (typeof window.ethereum !== "undefined") {
    const web3 = new Web3(window.ethereum);
    accounts = await ethereum.request({ method: "eth_requestAccounts" });

    // Carrega o ABI do contrato
    const response = await fetch("./abi/ContratoPaciente.json");
    const contratoJson = await response.json();

    const abi = contratoJson.abi;
    const contractAddress = "0xA8295D3811292A6A686244151E46a11Ec9BB4282"; // substitua pelo endereço do Ganache

    contract = new web3.eth.Contract(abi, contractAddress);
    console.log("✅ DApp conectado com sucesso!");
  } else {
    alert("MetaMask não encontrado! Instale a extensão para continuar.");
  }
}

function validarCampos() {
  let valido = true;

  const cpf = document.getElementById("cpf");
  const cep = document.getElementById("cep");
  const complemento = document.getElementById("complemento");
  const mensagem = document.getElementById("mensagem");

  // Reset
  [cpf, cep, complemento].forEach(el => el.classList.remove("erro"));

  // CPF → 11 números obrigatórios
  if (!/^\d{11}$/.test(cpf.value)) {
    cpf.classList.add("erro");
    valido = false;
  }

  // CEP → 8 números obrigatórios
  if (!/^\d{8}$/.test(cep.value)) {
    cep.classList.add("erro");
    valido = false;
  }

  // Complemento → opcional, mas só números se preenchido
  if (complemento.value && !/^\d+$/.test(complemento.value)) {
    complemento.classList.add("erro");
    valido = false;
  }

  if (!valido) {
    mensagem.textContent = "⚠️ Verifique os campos destacados.";
    mensagem.style.color = "red";
  }

  return valido;
}

async function cadastrarPaciente(event) {
  event.preventDefault();
  const mensagem = document.getElementById("mensagem");

  if (!validarCampos()) return;

  const name = document.getElementById("name").value;
  const age = parseInt(document.getElementById("age").value);
  const cpf = document.getElementById("cpf").value;
  const homeAddress = document.getElementById("homeAddress").value;
  const cep = document.getElementById("cep").value;
  const complemento = document.getElementById("complemento").value;

  try {
    await contract.methods
      .cadastrarPaciente(name, age, cpf, homeAddress, cep, complemento)
      .send({ from: accounts[0] });

    mensagem.textContent = "✅ Paciente cadastrado com sucesso!";
    mensagem.style.color = "green";
    document.getElementById("pacienteForm").reset();
  } catch (error) {
    console.error("Erro ao cadastrar paciente:", error);
    mensagem.textContent = "❌ Erro no cadastro. Veja o console.";
    mensagem.style.color = "red";
  }
}

window.onload = init;
