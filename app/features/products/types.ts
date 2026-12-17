export interface Product {
  id: number;
  title: string;
  price: number;
  rating: number | null;
  stock: number | null;
  thumbnail: string | null;
}

export interface ProductPage {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface ProductQuery {
  page: number;
  limit: number;
  category?: string;
  search?: string;
}

export class ProductApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
    public readonly retryAfterMs?: number,
  ) {
    super(message);
    this.name = "ProductApiError";
  }
}
