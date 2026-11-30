# 1357. Apply Discount Every n Orders

[View on LeetCode](https://leetcode.com/problems/apply-discount-every-n-orders/)

## Problem

Design a `Cashier` for a supermarket that gives every `n`th customer a percentage discount.

- The store's catalogue is given as two parallel arrays: `products` (IDs) and `prices`.
- Each bill is given as two parallel arrays: `product` (IDs bought) and `amount` (quantities).
- The subtotal is the sum of quantity × price over all items on the bill.
- Every `n`th customer pays `subtotal * (100 - discount) / 100`.

### Interface

| Method                                   | Description                                                |
| ---------------------------------------- | ---------------------------------------------------------- |
| `Cashier(n, discount, products, prices)` | Initializes the cashier.                                   |
| `getBill(product, amount)`               | Returns the final total, with the discount applied if due. |

Answers within `10^-5` of the actual value are accepted.

## Example

With `n = 3`, `discount = 50`, products `1..7` priced `[100, 200, 300, 400, 300, 200, 100]`:

| Customer | `product`         | `amount`             | Result | Discounted?      |
| -------- | ----------------- | -------------------- | ------ | ---------------- |
| 1        | `[1,2]`           | `[1,2]`              | 500.0  | No               |
| 2        | `[3,7]`           | `[10,10]`            | 4000.0 | No               |
| 3        | `[1,2,3,4,5,6,7]` | `[1,1,1,1,1,1,1]`    | 800.0  | Yes (from 1600)  |
| 4        | `[4]`             | `[10]`               | 4000.0 | No               |
| 5        | `[7,3]`           | `[10,10]`            | 4000.0 | No               |
| 6        | `[7,5,3,1,6,4,2]` | `[10,10,10,9,9,9,7]` | 7350.0 | Yes (from 14700) |
| 7        | `[2,3,5]`         | `[5,3,2]`            | 2500.0 | No               |

## Constraints

- `1 <= n <= 10^4`
- `0 <= discount <= 100`
- `1 <= products.length <= 200`
- `prices.length == products.length`
- `1 <= products[i] <= 200`
- `1 <= prices[i] <= 1000`
- All values in `products` are unique.
- `1 <= product.length <= products.length`
- `amount.length == product.length`
- Every `product[j]` exists in `products`.
- `1 <= amount[j] <= 1000`
- All values in `product` are unique.
- `getBill` is called at most `1000` times.

## Approach

1. In the constructor, map each product ID to its price for constant-time lookup.
2. On each `getBill` call, increment the customer count.
3. Sum price × quantity for the items on the bill.
4. If the count is divisible by `n`, apply the discount.

## Solution (TypeScript)

```typescript
class Cashier {
  private readonly price = new Map<number, number>();
  private count = 0;

  constructor(
    private readonly n: number,
    private readonly discount: number,
    products: number[],
    prices: number[],
  ) {
    products.forEach((id, i) => this.price.set(id, prices[i]));
  }

  getBill(product: number[], amount: number[]): number {
    this.count++;

    let total = product.reduce(
      (sum, id, i) => sum + this.price.get(id)! * amount[i],
      0,
    );

    if (this.count % this.n === 0) {
      total *= (100 - this.discount) / 100;
    }

    return total;
  }
}
```

## Complexity

`P` is the number of products in the store and `k` is the number of items on a bill.

| Operation   | Time         | Space |
| ----------- | ------------ | ----- |
| Constructor | O(P)         | O(P)  |
| `getBill`   | O(k) average | O(1)  |
