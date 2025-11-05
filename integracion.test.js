const { calcularTotalPedido } = require("./pedido");
const { generarResumen } = require("./funcionGrupo6");

test("flujo completo: calcular total y generar resumen", () => {
  const productos = [{ precio: 100, cantidad: 2 }];
  const total = calcularTotalPedido(productos, 10);
  const resumen = generarResumen(productos, 10, "María");

  expect(total).toBe(180);
  expect(resumen).toBe("Cliente: María, Cantidad: 2, Total: S/180.00");
});
