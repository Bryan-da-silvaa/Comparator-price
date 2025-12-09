import { Test, TestingModule } from '@nestjs/testing';
import { ComparatorController } from './comparator.controller';

describe('ComparatorController', () => {
  let controller: ComparatorController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [ComparatorController],
    }).compile();

    controller = module.get<ComparatorController>(ComparatorController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
