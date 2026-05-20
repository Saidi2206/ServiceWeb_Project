import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';
import { Float } from '@nestjs/graphql';

@InputType()
export class CreateVehicleInput {
  @Field()
  @IsNotEmpty()
  plate: string;

  @Field()
  @IsNotEmpty()
  brand: string;

  @Field()
  @IsNotEmpty()
  model: string;
}

@InputType()
export class AddGpsPositionInput {
  @Field(() => Float)
  latitude: number;

  @Field(() => Float)
  longitude: number;

  @Field(() => Float)
  vehicleId: number;
}