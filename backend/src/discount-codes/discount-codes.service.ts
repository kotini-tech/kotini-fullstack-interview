import { Injectable, NotFoundException } from '@nestjs/common';
import { DiscountCodesRepository } from './discount-codes.repository';
import type { CreateDiscountCodeDto } from './dto/create-discount-code.dto';
import { DiscountCode } from './entities/discount-code.entity';

@Injectable()
export class DiscountCodesService {
  // TODO: Inject repository through constructor (Dependency Inversion Principle)
  private repository = new DiscountCodesRepository();

  async create(createDto: CreateDiscountCodeDto): Promise<DiscountCode> {
    const discountCode = new DiscountCode(
      createDto.code,
      createDto.discountPercent,
      new Date(createDto.expiresAt),
      createDto.maxUsage,
    );
    return this.repository.create(discountCode);
  }

  async findAll(): Promise<DiscountCode[]> {
    return this.repository.findAll();
  }

  async findOne(id: string): Promise<DiscountCode> {
    const code = await this.repository.findById(id);
    if (!code) {
      throw new NotFoundException(`Discount code with ID ${id} not found`);
    }
    return code;
  }

  async validate(code: string): Promise<{ valid: boolean; message?: string }> {
    const discountCode = await this.repository.findByCode(code);

    if (!discountCode) {
      return { valid: false, message: 'Discount code not found' };
    }

    // TODO: Extract this validation logic into a separate class/function
    // This violates Single Responsibility Principle - service is doing validation logic
    const now = new Date();
    if (discountCode.expiresAt < now) {
      return { valid: false, message: 'Discount code has expired' };
    }

    if (discountCode.currentUsage >= discountCode.maxUsage) {
      return { valid: false, message: 'Discount code usage limit exceeded' };
    }

    return { valid: true };
  }

  async apply(code: string): Promise<DiscountCode> {
    const discountCode = await this.repository.findByCode(code);

    if (!discountCode) {
      throw new NotFoundException(`Discount code ${code} not found`);
    }

    // TODO: Use the extracted validation logic here
    const validation = await this.validate(code);
    if (!validation.valid) {
      throw new Error(validation.message);
    }

    discountCode.currentUsage += 1;
    return this.repository.update(discountCode);
  }
}
