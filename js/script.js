$(document).ready(function () {
  // Aparecer suavemente al cargar la página
  $("#resumen-kpis").hide().fadeIn(600);

  // Mostrar u ocultar el resumen al hacer clic en el botón
  $("#btn-toggle-resumen").click(function () {
    $("#resumen-kpis").slideToggle(400);
  });

  // Cambiar color del borde al pasar el cursor encima de una tarjeta
  $(".tarjeta").hover(
    function () {
      $(this).css("border-color", "#0f766e");
    },
    function () {
      $(this).css("border-color", "#2563eb");
    }
  );

  // Filtrar filas de la tabla al soltar tecla en el buscador
  $("#buscador").keyup(function () {
    var texto = $(this).val().toLowerCase();
    $("#tabla-operativa tbody tr").each(function () {
      var fila = $(this).text().toLowerCase();
      if (fila.indexOf(texto) > -1) {
        $(this).show();
      } else {
        $(this).hide();
      }
    });
  });

  // Limpiar buscador al presionar Escape
  $("#buscador").keydown(function (e) {
    if (e.key === "Escape") {
      $(this).val("");
      $("#tabla-operativa tbody tr").show();
    }
  });
});
