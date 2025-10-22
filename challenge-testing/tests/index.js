class CarritoCompra{
    constructor(){
        this.cart = []
    }
agregarProducto(product){
this.cart.push(product)
}

isEmpy(){
    return !this.cart?.length;
    }

calcularTotal(){
    if (this.isEmpy()) return 0
    if(!this.cart.length){
        return 0;
    }
    // reduce
    return this.cart.reduce((total,product)=>{
        return total + product.price;
    },0);

    let total = 0;
    this.cart.forEach(product=>{
        total += product.price;
    })
    return total;

}

aplicarDescuento(percentege){
    if(this.isEmpy())return this.calcularTotal();

    const total = this.calcularTotal()
    return total-total* (percentege/100);
    // return this.calcularTotal() - this.calcularTotal()*(percentege/100); // otra forma 
}
}


module.exports = CarritoCompra;
