import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { TrafficService } from './traffic.service';
import { Zone } from './zone.entity';
import { CreateZoneInput, UpdateDensityInput } from './dto/traffic.input';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/roles.decorator';
import { UserRole } from '../auth/user.entity';

@Resolver(() => Zone)
export class TrafficResolver {
  constructor(private trafficService: TrafficService) {}

  @Mutation(() => Zone)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  createZone(@Args('input') input: CreateZoneInput) {
    return this.trafficService.createZone(input);
  }

  @Query(() => [Zone])
  zones() {
    return this.trafficService.findAll();
  }

  @Query(() => Zone)
  zone(@Args('id', { type: () => Int }) id: number) {
    return this.trafficService.findOne(id);
  }

  @Mutation(() => Zone)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  updateDensity(@Args('input') input: UpdateDensityInput) {
    return this.trafficService.updateDensity(input);
  }

  @Query(() => [Zone])
  congestedZones() {
    return this.trafficService.getCongestedZones();
  }
}