import { Module } from '@nestjs/common';
import { AuthsModule } from './auths/auths.module';
import { PayrollModule } from './payroll/payroll.module';
import { UserModule } from './user/user.module';
import { EmployeeModule } from './employee/employee.module';
import { DepartmentModule } from './department/department.module';
import { AttendanceModule } from './attendance/attendance.module';
import { LeaveModule } from './leave/leave.module';
@Module({
  imports: [
    AuthsModule,
    PayrollModule,
    UserModule,
    EmployeeModule,
    DepartmentModule,
    AttendanceModule,
    LeaveModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
