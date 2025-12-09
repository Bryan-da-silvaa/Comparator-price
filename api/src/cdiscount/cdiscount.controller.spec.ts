import { Test, TestingModule } from '@nestjs/testing';
import { CdiscountController } from './cdiscount.controller';

describe('CdiscountController', () => {
  let controller: CdiscountController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CdiscountController],
    }).compile();

    controller = module.get<CdiscountController>(CdiscountController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
