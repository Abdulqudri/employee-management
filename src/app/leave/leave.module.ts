import { Module } from '@nestjs/common';
import { LeaveService } from './services/leave.service';
import { LeaveController } from './leave.controller';

@Module({
  controllers: [LeaveController],
  providers: [LeaveService],
})
export class LeaveModule {}
