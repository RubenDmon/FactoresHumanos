document.querySelectorAll(".btn.pedido").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.dataset.item;
    const mensaje = document.getElementById("mensaje");
    const audio = document.getElementById("audio-confirm");

    mensaje.textContent = `Has pedido: ${item}. ✅ ¡Tu solicitud ha sido enviada correctamente!`;
    mensaje.style.color = "#2f7b2f";
    audio.currentTime = 0;
    audio.play();
  });
});
