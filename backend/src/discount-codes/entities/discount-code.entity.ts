export class DiscountCode {
  id: string;
  code: string;
  discountPercent: number;
  expiresAt: Date;
  maxUsage: number;
  currentUsage: number;
  createdAt: Date;

  constructor(
    code: string,
    discountPercent: number,
    expiresAt: Date,
    maxUsage: number,
  ) {
    this.id = Math.random().toString(36).substring(7);
    this.code = code;
    this.discountPercent = discountPercent;
    this.expiresAt = expiresAt;
    this.maxUsage = maxUsage;
    this.currentUsage = 0;
    this.createdAt = new Date();
  }
}

