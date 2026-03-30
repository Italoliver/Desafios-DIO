// 🦸‍♂️ Definindo a Classe do Herói
class Heroi {
  // Construtor para inicializar as propriedades do objeto
  constructor(nome, idade, tipo) {
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
  }

  // ⚔️ Método atacar
  atacar() {
    let ataque = ""; // Variável para armazenar o tipo de ataque

    // 🔀 Estrutura de decisão para definir o ataque com base no tipo
    switch (this.tipo.toLowerCase()) {
      case "mago":
        ataque = "magia";
        break;
      case "guerreiro":
        ataque = "espada";
        break;
      case "monge":
        ataque = "artes marciais";
        break;
      case "ninja":
        ataque = "shuriken";
        break;
      default:
        ataque = "um ataque misterioso"; // Caso caia um tipo não mapeado
    }

    // 📢 Saída exibindo a mensagem solicitada
    console.log(`O ${this.tipo} atacou usando ${ataque}`);
  }
}

// 🧙‍♂️ Criando os objetos (Instanciando a classe)
const heroiMago = new Heroi("Gandalf", 2019, "mago");
const heroiGuerreiro = new Heroi("Arthur", 35, "guerreiro");
const heroiMonge = new Heroi("Aang", 112, "monge");
const heroiNinja = new Heroi("Hanzo", 28, "ninja");

// 📦 Colocando nossos heróis em um Array (Variável + Operadores implícitos de índice)
const listaDeHerois = [heroiMago, heroiGuerreiro, heroiMonge, heroiNinja];

console.log("🔥 COMEÇANDO A BATALHA! 🔥\n");

// 🔄 Laço de repetição para fazer todos os heróis atacarem de uma vez!
for (let i = 0; i < listaDeHerois.length; i++) {
  listaDeHerois[i].atacar();
}
