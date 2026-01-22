import { Controller, Post, UseGuards, Request, Body } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { AiService } from './ai.service';
import { GenerateDto } from './dto/generate.dto';
import { UserRequest } from '../common/interfaces/user-request.interface';

@Controller('ai')
@UseGuards(JwtAuthGuard)
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('generate')
  async generate(@Request() req: UserRequest, @Body() generateDto: GenerateDto) {
    return this.aiService.generate(req.user.id, generateDto);
  }
}

