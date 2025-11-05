const { generarResumen } = require("./funcionGrupo6");

test("genera resumen correctamente", () => {
  const productos = [{ precio: 20, cantidad: 2 }, { precio: 10, cantidad: 1 }];
  expect(generarResumen(productos, 0, "Juan")).toBe("Cliente: Juan, Cantidad: 3, Total: S/50.00");
});

test("muestra error si no hay productos", () => {
  const productos = [];
  expect(generarResumen(productos, 0, "Juan")).toBe("Error: no hay productos en el pedido");
});
