import type { INestApplication } from '@nestjs/common';
import { Test, type TestingModule } from '@nestjs/testing';
import * as request from 'supertest';
import { AppModule } from '../../src/app.module';

describe('DiscountCodes (e2e)', () => {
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

  // TODO: Outline what an E2E test would cover
  // E2E tests should test the complete user flow:
  // 1. Create a discount code via POST /discount-codes
  // 2. Validate the created code via POST /discount-codes/validate
  // 3. Verify the code appears in the list via GET /discount-codes
  // 4. Test edge cases (expired codes, usage limits, etc.)
  //
  // These tests simulate real user scenarios and test the entire stack
  // from HTTP request to response, including all layers.
});
