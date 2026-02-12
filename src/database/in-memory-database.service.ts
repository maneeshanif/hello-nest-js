import { Injectable } from '@nestjs/common';
import { User } from '../users/entities/user.entity';
import { Product } from '../products/entities/product.entity';

@Injectable()
export class InMemoryDatabaseService {
  private users: User[] = [];
  private products: Product[] = [];
  private userIdCounter = 1;
  private productIdCounter = 1;

  // User methods
  async createUser(userData: Partial<User>): Promise<User> {
    const user = new User();
    Object.assign(user, {
      ...userData,
      id: this.userIdCounter++,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    this.users.push(user);
    return user;
  }

  async findAllUsers(): Promise<User[]> {
    return [...this.users];
  }

  async findUserById(id: number): Promise<User | null> {
    return this.users.find((user) => user.id === id) || null;
  }

  async findUserByEmail(email: string): Promise<User | null> {
    return this.users.find((user) => user.email === email) || null;
  }

  async updateUser(id: number, userData: Partial<User>): Promise<User | null> {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) return null;

    this.users[index] = {
      ...this.users[index],
      ...userData,
      updatedAt: new Date(),
    };
    return this.users[index];
  }

  async deleteUser(id: number): Promise<boolean> {
    const index = this.users.findIndex((user) => user.id === id);
    if (index === -1) return false;
    this.users.splice(index, 1);
    return true;
  }

  // Product methods
  async createProduct(productData: Partial<Product>): Promise<Product> {
    const product = new Product();
    Object.assign(product, {
      ...productData,
      id: this.productIdCounter++,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    this.products.push(product);
    return product;
  }

  async findAllProducts(): Promise<Product[]> {
    return [...this.products];
  }

  async findProductById(id: number): Promise<Product | null> {
    return this.products.find((product) => product.id === id) || null;
  }

  async findProductsByCategory(category: string): Promise<Product[]> {
    return this.products.filter((product) => product.category === category);
  }

  async updateProduct(
    id: number,
    productData: Partial<Product>,
  ): Promise<Product | null> {
    const index = this.products.findIndex((product) => product.id === id);
    if (index === -1) return null;

    this.products[index] = {
      ...this.products[index],
      ...productData,
      updatedAt: new Date(),
    };
    return this.products[index];
  }

  async deleteProduct(id: number): Promise<boolean> {
    const index = this.products.findIndex((product) => product.id === id);
    if (index === -1) return false;
    this.products.splice(index, 1);
    return true;
  }
}
