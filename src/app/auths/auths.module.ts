import { Module } from '@nestjs/common';
import { AuthsService } from './services/auths.service';
import { AuthsController } from './controllers/auths.controller';


@Module({
  controllers: [AuthsController],
  providers: [AuthsService],
})
export class AuthsModule {}
