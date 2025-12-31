import type { DiscountCode } from './entities/discount-code.entity';

// TODO: Create an interface for this repository to follow Interface Segregation Principle
// TODO: Use dependency injection instead of direct instantiation
export class DiscountCodesRepository {
  private codes: Map<string, DiscountCode> = new Map();

  async findAll(): Promise<DiscountCode[]> {
    return Array.from(this.codes.values());
  }

  async findById(id: string): Promise<DiscountCode | null> {
    return this.codes.get(id) || null;
  }

  async findByCode(code: string): Promise<DiscountCode | null> {
    const allCodes = Array.from(this.codes.values());
    return allCodes.find((c) => c.code === code) || null;
  }

  async create(discountCode: DiscountCode): Promise<DiscountCode> {
    this.codes.set(discountCode.id, discountCode);
    return discountCode;
  }

  async update(discountCode: DiscountCode): Promise<DiscountCode> {
    this.codes.set(discountCode.id, discountCode);
    return discountCode;
  }

  async delete(id: string): Promise<void> {
    this.codes.delete(id);
  }
}
