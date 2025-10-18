import { Controller } from '@nestjs/common';
import { AuthsService } from '../services/auths.service';

@Controller('auths')
export class AuthsController {
  constructor(private readonly authsService: AuthsService) {}
}
