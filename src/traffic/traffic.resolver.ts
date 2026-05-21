import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { TrafficService } from './traffic.service';
import { Zone } from './zone.entity';
import { CreateZoneInput, UpdateDensityInput } from './dto/traffic.input';

@Resolver(() => Zone)
export class TrafficResolver {
  constructor(private trafficService: TrafficService) {}

  @Mutation(() => Zone)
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
  updateDensity(@Args('input') input: UpdateDensityInput) {
    return this.trafficService.updateDensity(input);
  }

  @Query(() => [Zone])
  congestedZones() {
    return this.trafficService.getCongestedZones();
  }
}