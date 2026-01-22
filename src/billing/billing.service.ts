import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SubscribeDto, SubscriptionPlan } from './dto/subscribe.dto';

@Injectable()
export class BillingService {
  constructor(private prisma: PrismaService) {}

  async subscribe(userId: string, subscribeDto: SubscribeDto) {
    // Check if user already has an active subscription
    const existingSubscription = await this.prisma.subscription.findUnique({
      where: { userId },
    });

    const planDuration = this.getPlanDuration(subscribeDto.plan);
    const endDate = planDuration ? new Date(Date.now() + planDuration) : null;

    if (existingSubscription) {
      // Update existing subscription
      const subscription = await this.prisma.subscription.update({
        where: { userId },
        data: {
          plan: subscribeDto.plan,
          status: 'active',
          startDate: new Date(),
          endDate,
        },
      });

      return {
        message: 'Subscription updated successfully',
        subscription,
      };
    } else {
      // Create new subscription
      const subscription = await this.prisma.subscription.create({
        data: {
          userId,
          plan: subscribeDto.plan,
          status: 'active',
          startDate: new Date(),
          endDate,
        },
      });

      return {
        message: 'Subscription created successfully',
        subscription,
      };
    }
  }

  private getPlanDuration(plan: SubscriptionPlan): number | null {
    // Return duration in milliseconds
    // Free plan has no expiration
    switch (plan) {
      case SubscriptionPlan.FREE:
        return null;
      case SubscriptionPlan.PRO:
        return 30 * 24 * 60 * 60 * 1000; // 30 days
      case SubscriptionPlan.ENTERPRISE:
        return 365 * 24 * 60 * 60 * 1000; // 1 year
      default:
        return null;
    }
  }

  async getSubscription(userId: string) {
    return this.prisma.subscription.findUnique({
      where: { userId },
    });
  }
}

