import { Controller, Post, Get, UseGuards, Request, Body } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { BillingService } from './billing.service';
import { SubscribeDto } from './dto/subscribe.dto';
import { UserRequest } from '../common/interfaces/user-request.interface';

@Controller('billing')
@UseGuards(JwtAuthGuard)
export class BillingController {
  constructor(private readonly billingService: BillingService) {}

  @Post('subscribe')
  async subscribe(@Request() req: UserRequest, @Body() subscribeDto: SubscribeDto) {
    return this.billingService.subscribe(req.user.id, subscribeDto);
  }

  @Get('subscription')
  async getSubscription(@Request() req: UserRequest) {
    return this.billingService.getSubscription(req.user.id);
  }
}

