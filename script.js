// 🎯 Manejo de pedidos reales desde el menú
document.querySelectorAll(".btn.pedido").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.dataset.item;
    const mensaje = document.getElementById("mensaje");
    const soundSuccess = document.getElementById("sound-success");

    mensaje.textContent = `Has pedido: ${item}. ✅ ¡Tu solicitud ha sido enviada correctamente!`;
    mensaje.style.color = "#2f7b2f";
    soundSuccess.currentTime = 0;
    soundSuccess.play();
  });
});

// 🎵 Experimentos de percepción auditiva
document.getElementById("pedidoBtn").addEventListener("click", () => {
  const sound = document.getElementById("sound-success");
  document.getElementById("mensaje").textContent = "✅ Pedido confirmado (sonido correcto).";
  sound.currentTime = 0;
  sound.play();
});

document.getElementById("errorBtn").addEventListener("click", () => {
  const sound = document.getElementById("sound-error");
  document.getElementById("mensaje").textContent = "❌ Error al procesar el pedido (alerta diferenciada).";
  sound.currentTime = 0;
  sound.play();
});

document.getElementById("malBtn").addEventListener("click", () => {
  const sound = document.getElementById("sound-neutral");
  document.getElementById("mensaje").textContent = "⚠️ Ejemplo de mal diseño: mismo sonido para error y éxito.";
  sound.currentTime = 0;
  sound.play();
});
