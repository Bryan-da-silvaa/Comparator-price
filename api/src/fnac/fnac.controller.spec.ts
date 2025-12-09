import { Test, TestingModule } from '@nestjs/testing';
import { FnacController } from './fnac.controller';

describe('FnacController', () => {
  let controller: FnacController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [FnacController],
    }).compile();

    controller = module.get<FnacController>(FnacController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
