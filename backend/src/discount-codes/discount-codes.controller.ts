import {
  Body,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
} from '@nestjs/common';
import type { DiscountCodesService } from './discount-codes.service';
import type { CreateDiscountCodeDto } from './dto/create-discount-code.dto';
import type { ValidateDiscountCodeDto } from './dto/validate-discount-code.dto';

@Controller('discount-codes')
export class DiscountCodesController {
  constructor(private readonly discountCodesService: DiscountCodesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() createDiscountCodeDto: CreateDiscountCodeDto) {
    // TODO: Add proper error handling
    return this.discountCodesService.create(createDiscountCodeDto);
  }

  @Get()
  findAll() {
    return this.discountCodesService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.discountCodesService.findOne(id);
  }

  @Post('validate')
  @HttpCode(HttpStatus.OK)
  validate(@Body() validateDto: ValidateDiscountCodeDto) {
    return this.discountCodesService.validate(validateDto.code);
  }
}
