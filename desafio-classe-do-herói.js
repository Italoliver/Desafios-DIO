// 1️⃣ Desafio Classificador de nível de Herói
const herois = [
    { nome: "Ítalo Oliveira", xp: 850 },
    { nome: "Antônio Abreu", xp: 2500 },
    { nome: "Dev Sênior de 20 Anos", xp: 12000 }
];

// 🔄 Laço de repetição
for (let i = 0; i < herois.length; i++) {
    let heroi = herois[i];
    let nivel = "";

    // 🧠 Estrutura de Decisão
    if (heroi.xp < 1000) {
        nivel = "Ferro";
    } else if (heroi.xp <= 2000) {
        nivel = "Bronze";
    } else if (heroi.xp <= 5000) {
        nivel = "Prata";
    } else if (heroi.xp <= 7000) {
        nivel = "Ouro";
    } else if (heroi.xp <= 8000) {
        nivel = "Platina";
    } else if (heroi.xp <= 9000) {
        nivel = "Ascendente";
    } else if (heroi.xp <= 10000) {
        nivel = "Imortal";
    } else {
        nivel = "Radiante"; // Acima de 10.001, você já pode codar em binário de cabeça
    }

    // 📢 Saída
    console.log(`O Herói de nome ${heroi.nome} está no nível de ${nivel}`);
}
