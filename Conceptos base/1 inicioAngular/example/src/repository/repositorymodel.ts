import { SimpleDataSource } from "../data/datasource.model";
import { Product } from "../data/product.model";

export class Model {
    private dataSource: SimpleDataSource;
    private products: Product[];
    private locator = (p: Product, id: number) => p.id == id;

    constructor() {
        this.dataSource = new SimpleDataSource();
        this.products = new Array<Product>();
        this.dataSource.getData().forEach(p => this.products.push(p));
    }

    
    getProducts(): Product[] {
        return this.products;
    }


    getProduct(id: number): any {
        return this.products.find(p=> this.locator(p, id));
    }


    saveProduct(product: Product) {
        if (product.id == null || product.id == 0) {
            product.id = this.generateId();
            this.products.push(product);
        } else {
            let index = this.products.findIndex(p => this.locator(p, product.id!));
            this.products.splice(index, 1, product);
        }
    }


    private generateId(): number {
        let candidate = 100;
        while (this.getProduct(candidate) != null) {
            candidate++;
        }
        return candidate;
    }


    deleteProduct(id: number) {
        let index = this.products.findIndex(p => this.locator(p, id));
        if (index > -1) {
            this.products.splice(index, 1);
        }
    }
}