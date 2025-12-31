import type { INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { AppModule } from '../../src/app.module';

describe('DiscountCodesController (integration)', () => {
  let app: INestApplication;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.useGlobalPipes(new (await import('@nestjs/common')).ValidationPipe());
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  // TODO: Write integration tests for API endpoints
  // Test cases to consider:
  // - POST /discount-codes - create a new discount code
  // - GET /discount-codes - retrieve all discount codes
  // - GET /discount-codes/:id - retrieve a specific discount code
  // - POST /discount-codes/validate - validate a discount code
  //
  // Integration tests should test the interaction between controller, service, and repository
  // but still use the actual in-memory repository (not mocked)
});
