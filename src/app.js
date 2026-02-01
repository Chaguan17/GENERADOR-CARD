window.onload = () => {
  generarCard();
  document.getElementById("newCardBtn").addEventListener("click", generarCard);
  // Generar carta automáticamente cada 10 segundos
  setInterval(generarCard, 10000);
};

function generarCard() {
  const symbol = [
    { class: "heart", symbol: "♥" },
    { class: "spade", symbol: "♠" },
    { class: "club", symbol: "♣" },
    { class: "diamond", symbol: "♦" }
  ];

  const valor = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];

  const suit = symbol[Math.floor(Math.random() * symbol.length)];
  const value = valor[Math.floor(Math.random() * valor.length)];

  const card = document.getElementById("card");
  const topSymbol = card.querySelector(".top-symbol");
  const bottomSymbol = card.querySelector(".bottom-symbol");
  const valorDiv = card.querySelector(".valor");

  // Reset clases
  card.className = "card " + suit.class;

  topSymbol.textContent = suit.symbol;
  bottomSymbol.textContent = suit.symbol;
  valorDiv.textContent = value;


  // Tamaño personalizado
  const width = document.getElementById("widthInput").value;
  const height = document.getElementById("heightInput").value;

  card.style.width = width + "px";
  card.style.height = height + "px";
}


