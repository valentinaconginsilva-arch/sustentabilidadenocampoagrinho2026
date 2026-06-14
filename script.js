function mostrarBeneficio() {

    const beneficios = [
        "🌱 Preserva os recursos naturais.",
        "💧 Reduz o desperdício de água.",
        "🌳 Protege a biodiversidade.",
        "🌎 Diminui os impactos ambientais.",
        "🚜 Promove uma agricultura mais eficiente."
    ];

    const sorteio = Math.floor(Math.random() * beneficios.length);

    document.getElementById("beneficio").innerText = beneficios[sorteio];
}