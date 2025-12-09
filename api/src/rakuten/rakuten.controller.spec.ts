import { Test, TestingModule } from '@nestjs/testing';
import { RakutenController } from './rakuten.controller';

describe('RakutenController', () => {
  let controller: RakutenController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [RakutenController],
    }).compile();

    controller = module.get<RakutenController>(RakutenController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
