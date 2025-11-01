// ==================== CAPTURA DEL FORMULARIO ====================

// Seleccionamos el formulario por su ID
const form = document.getElementById("contactForm");

// Escuchamos el evento 'submit' (cuando el usuario hace clic en "Enviar")
form.addEventListener("submit", function(event) {
  // Prevenimos que el formulario se envíe de forma tradicional (recargar página)
  event.preventDefault();

  // Mostramos el mensaje en la consola
  console.log("Formulario enviado correctamente");

  // (Opcional) Limpiamos los campos después del envío
  form.reset();
});
