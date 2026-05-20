import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { VehiclesService } from './vehicles.service';
import { Vehicle } from './vehicle.entity';
import { GpsPosition } from './gps-position.entity';
import { CreateVehicleInput, AddGpsPositionInput } from './dto/vehicle.input';

@Resolver(() => Vehicle)
export class VehiclesResolver {
  constructor(private vehiclesService: VehiclesService) {}

  @Mutation(() => Vehicle)
  createVehicle(@Args('input') input: CreateVehicleInput) {
    return this.vehiclesService.create(input);
  }

  @Query(() => [Vehicle])
  vehicles() {
    return this.vehiclesService.findAll();
  }

  @Query(() => Vehicle)
  vehicle(@Args('id', { type: () => Int }) id: number) {
    return this.vehiclesService.findOne(id);
  }

  @Mutation(() => GpsPosition)
  addGpsPosition(@Args('input') input: AddGpsPositionInput) {
    return this.vehiclesService.addPosition(input);
  }

  @Query(() => [GpsPosition])
  vehicleHistory(@Args('vehicleId', { type: () => Int }) vehicleId: number) {
    return this.vehiclesService.getHistory(vehicleId);
  }
}