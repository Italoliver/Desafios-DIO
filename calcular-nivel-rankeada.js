// Desafio: Calculadora de partidas Rankeadas
function calcularNivelRankeada(vitorias, derrotas) {
  const saldoVitorias = vitorias - derrotas;
  let nivel = "";
  if (saldoVitorias < 11) {
    nivel = "Ferro";
  } else if (saldoVitorias < 20) {
    nivel = "Bronze";
  } else if (saldoVitorias < 50) {
    nivel = "Prata";
  } else if (saldoVitorias < 80) {
    nivel = "Ouro";
  } else if (saldoVitorias < 90) {
    nivel = "Diamante";
  } else if (saldoVitorias < 100) {
    nivel = "Lendário";
  } else if (saldoVitorias >= 101) {
    nivel = "Imortal";
  } else {
    nivel = "Elo Perdido (Bug na Matrix)";
  }
  return `O Herói tem de saldo de ${saldoVitorias} e está no nível de ${nivel}`;
}
const listaDeJogadores = [
  { nome: "NoobMaster", vitorias: 8, derrotas: 20 },
  { nome: "LendárioFaker", vitorias: 45, derrotas: 10 }, 
  { nome: "Ítaloliver", vitorias: 110, derrotas: 21 },
  { nome: "Alquimista", vitorias: 150, derrotas: 2 }
];
// O Laço de Repetição (for...of) varrendo os jogadores um por um
console.log("🔥 --- PROCESSANDO O ELO DOS JOGADORES --- 🔥\n");
for (const jogador of listaDeJogadores) {
  const resultado = calcularNivelRankeada(jogador.vitorias, jogador.derrotas);
  console.log(`[${jogador.nome}] -> ${resultado}`);
}
