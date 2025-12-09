import { Test, TestingModule } from '@nestjs/testing';
import { AsusController } from './asus.controller';

describe('AsusController', () => {
  let controller: AsusController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AsusController],
    }).compile();

    controller = module.get<AsusController>(AsusController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
