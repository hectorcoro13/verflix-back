const CarritoCompra = require ("./index");

describe ("CarritoCompra",()=>{
    let carrito;
    let sampleProducts;
    beforeEach(()=>{
    carrito = new CarritoCompra();
    sampleProducts ={
        product_1: { name: "Zapatillas",price:10 },
        product_2: {name: "Remera",price :10},
        product_3: {name:"Pantalon",price: 10},
    };
    });
it ("Debe tener un constructor que inicializa el carrito como un array vacío",()=>{
expect (Array.isArray(carrito.cart)).toBe (true);
expect (carrito.cart.length).toBe(0);


expect(carrito.cart).toEqual([]);
});



it ("Debe tener el método agregarProducto que agregue un nuevo producto al carrito",()=>{
    expect(carrito.agregarProducto).toBeDefined();
    carrito.agregarProducto(sampleProducts.product_1);
expect(carrito.cart.length).toBe(1);
carrito.agregarProducto(sampleProducts.product_2);
carrito.agregarProducto(sampleProducts.product_3);
    expect(carrito.cart).toContain(sampleProducts.product_1);
    expect(carrito.cart).toContain(sampleProducts.product_2);
    expect(carrito.cart).toContain(sampleProducts.product_3);

    expect(carrito.cart.length).toBe(3);
});

it ("Debe tener el método calcularTotal que devuelve la suma del total de la compra",()=>{
    expect(carrito.calcularTotal).toBeDefined();
    expect(carrito.calcularTotal()).toBe(0);
    carrito.agregarProducto({
        name: "Zapatillas",price:10});
    carrito.agregarProducto({name: "Remera",price :10});
    carrito.agregarProducto({name:"Pantalon",price: 10});
    expect(carrito.calcularTotal()).toBe(30);
});

it ("Debe tener el método aplicarDescuento que recibe un porcentaje de descuento a aplicar sobre el total de la compra y retorna un nuevo total",()=>{
    expect(carrito.aplicarDescuento).toBeDefined();
    expect(carrito.calcularTotal()).toBe(0);
    expect(carrito.aplicarDescuento(10)).toBe(0);
//  la otra manera de hacerlo es 
carrito.agregarProducto({
    name: "Zapatillas",price:10});
carrito.agregarProducto({name: "Remera",price :10});
carrito.agregarProducto({name:"Pantalon",price: 10});

const priceDiscount = carrito.calcularTotal() - 3;
expect(carrito.aplicarDescuento(10)).toBe(priceDiscount);

 
});
});