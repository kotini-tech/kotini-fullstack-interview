// TODO: Add validation decorators (@IsString(), @IsNumber(), @IsDate(), etc.)
export class CreateDiscountCodeDto {
  code: string;
  discountPercent: number;
  expiresAt: string; // ISO date string
  maxUsage: number;
}

