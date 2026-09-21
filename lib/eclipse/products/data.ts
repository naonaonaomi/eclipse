// PRODUCTS の骨格。訳文・価格は lib/eclipse/content/*.ts の products[id] にある
export type ProductEntry = {
  id: string;
  recommended: boolean;
};

const productEntries: ProductEntry[] = [
  { id: "standard", recommended: false },
  { id: "deluxe", recommended: true },
  { id: "collectors", recommended: false },
];

export function getProducts(): ProductEntry[] {
  return productEntries;
}
