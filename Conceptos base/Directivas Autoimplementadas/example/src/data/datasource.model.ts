import { Product } from "./product.model";

export class SimpleDataSource {
    private data: Product[];

    constructor() {
        this.data = new Array<Product>(
            new Product(1, "Kayak", "Watersports", 275),
            new Product(2, "Lifejacket", "Watersports", 48.95),
            new Product(3, "Soccer Ball", "Soccer", 19.5),
            new Product(4, "Corner Flags", "Soccer", 34.95),
            new Product(5, "Stadium", "Soccer", 79500),
            new Product(6, "Thinking Cap", "Chess", 16),
            new Product(7, "Unsteady Chair", "Chess", 29.95),
            new Product(8, "Human Chess Board", "Chess", 75),
            new Product(9, "Bling-Bling King", "Chess", 1200)
        );
    }
    getData(): Product[] {
        return this.data;
    }
};