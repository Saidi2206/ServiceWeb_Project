import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { NotificationsService } from './notifications.service';
import { Notification } from './notification.entity';
import { CreateNotificationInput } from './dto/notification.input';

@Resolver(() => Notification)
export class NotificationsResolver {
  constructor(private notificationsService: NotificationsService) {}

  @Mutation(() => Notification)
  createNotification(@Args('input') input: CreateNotificationInput) {
    return this.notificationsService.create(input);
  }

  @Query(() => [Notification])
  notifications() {
    return this.notificationsService.findAll();
  }

  @Query(() => [Notification])
  userNotifications(@Args('userId', { type: () => Int }) userId: number) {
    return this.notificationsService.findByUser(userId);
  }

  @Mutation(() => Notification)
  markNotificationAsRead(@Args('id', { type: () => Int }) id: number) {
    return this.notificationsService.markAsRead(id);
  }
}