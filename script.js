// Modo normal (buen diseño)
document.querySelectorAll(".btn.pedido").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.dataset.item;
    const mensaje = document.getElementById("mensaje");
    const soundSuccess = document.getElementById("sound-success");
    const soundNeutral = document.getElementById("sound-neutral");
    const soundFail = document.getElementById("sound-error");

    const isBadMode = document.body.classList.contains("bad-mode");

    let sound = soundSuccess;

    if (!isBadMode) {
      if (item.toLowerCase() === "tiramisú") {
        // ❌ Tiramisú no se puede pedir
        mensaje.textContent = "❌ Error al procesar el pedido (alerta diferenciada).";
        mensaje.style.color = "#b00";
        sound = soundFail;
      } else {
        // ✅ Pedido correcto
        mensaje.textContent = `Has pedido: ${item}. ✅ ¡Tu solicitud ha sido enviada correctamente!`;
        mensaje.style.color = "#2f7b2f";
      }
    } 
    // 💥 Si estamos en modo malo
    else {
      mensaje.textContent = `Has pedido: ${item}. ✅ ¡Tu solicitud ha sido enviada!`;
      mensaje.style.color = "#800";
      sound = soundNeutral;
    }

    sound.currentTime = 0;
    sound.play();
  });
});

// Probar los difernetes sonidos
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

// Alternar modo bueno/malo
document.getElementById("toggleModeBtn").addEventListener("click", () => {
  const body = document.body;
  const goodMenu = document.getElementById("goodMenu");
  const badMenu = document.getElementById("badMenu");
  const btn = document.getElementById("toggleModeBtn");

  body.classList.toggle("bad-mode");

  if (body.classList.contains("bad-mode")) {
    goodMenu.classList.add("hidden");
    badMenu.classList.remove("hidden");
    btn.textContent = "🌞 Cambiar a modo buen diseño";
  } else {
    goodMenu.classList.remove("hidden");
    badMenu.classList.add("hidden");
    btn.textContent = "🌓 Cambiar a modo mal diseño";
  }
});
