import { Module } from '@nestjs/common';
import { DiscountCodesModule } from './discount-codes/discount-codes.module';

@Module({
  imports: [DiscountCodesModule],
})
export class AppModule {}

