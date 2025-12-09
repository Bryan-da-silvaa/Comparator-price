import { Test, TestingModule } from '@nestjs/testing';
import { DartyController } from './darty.controller';

describe('DartyController', () => {
  let controller: DartyController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DartyController],
    }).compile();

    controller = module.get<DartyController>(DartyController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
