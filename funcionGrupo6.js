const { calcularTotalPedido } = require("./pedido");

function generarResumen(productos, descuento, cliente) {
  const total = calcularTotalPedido(productos, descuento);
  if (typeof total === "string") return total; // si hay error en la base

  const cantidadTotal = productos.reduce((acc, p) => acc + p.cantidad, 0);
  return `Cliente: ${cliente || "No informado"}, Cantidad: ${cantidadTotal}, Total: S/${total.toFixed(2)}`;
}

module.exports = { generarResumen };
