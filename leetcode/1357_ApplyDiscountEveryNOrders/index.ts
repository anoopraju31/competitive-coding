class Cashier {
    private readonly price = new Map<number, number>();
    private count = 0;
    private n = 0;
    private discount = 0;

    constructor(n: number, discount: number, products: number[], prices: number[]) {
        this.n = n;
        this.discount = discount;
        products.forEach((id, i) => this.price.set(id, prices[i]));
    }

    getBill(product: number[], amount: number[]): number {
        this.count++;

        let total = product.reduce((sum, id, i) => sum + this.price.get(id)! * amount[i], 0);

        if (this.count % this.n === 0) total *= (100 - this.discount) / 100;

        return total;
    }
}

/**
 * Your Cashier object will be instantiated and called as such:
 * var obj = new Cashier(n, discount, products, prices)
 * var param_1 = obj.getBill(product,amount)
 */