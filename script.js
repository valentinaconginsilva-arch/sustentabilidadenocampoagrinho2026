const beneficios = [
    "💧 Economia de água.",
    "🌱 Preservação do solo.",
    "🐝 Proteção da biodiversidade.",
    "☀ Uso de energia limpa.",
    "🌳 Conservação das matas.",
    "🍎 Produção de alimentos mais saudáveis.",
    "🌎 Redução dos impactos ambientais."
];

function mostrarBeneficio() {

    let sorteio =
        beneficios[Math.floor(Math.random() * beneficios.length)];

    document.getElementById("resultado").innerHTML =
        sorteio;
}

function respostaCorreta() {

    document.getElementById("quizResultado").innerHTML =
        "✅ Parabéns! O reflorestamento ajuda a preservar o meio ambiente.";
}

function respostaErrada() {

    document.getElementById("quizResultado").innerHTML =
        "❌ Tente novamente.";
}