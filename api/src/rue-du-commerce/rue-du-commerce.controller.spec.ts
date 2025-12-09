import { Test, TestingModule } from '@nestjs/testing';
import { RueDuCommerceController } from './rue-du-commerce.controller';

describe('RueDuCommerceController', () => {
  let controller: RueDuCommerceController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RueDuCommerceController],
    }).compile();

    controller = module.get<RueDuCommerceController>(RueDuCommerceController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
