import { InputType, Field, Float } from '@nestjs/graphql';
import { IsNotEmpty, Min, Max } from 'class-validator';

@InputType()
export class CreateZoneInput {
  @Field()
  @IsNotEmpty()
  name: string;

  @Field(() => Float)
  latitude: number;

  @Field(() => Float)
  longitude: number;
}

@InputType()
export class UpdateDensityInput {
  @Field()
  zoneId: number;

  @Field(() => Float)
  @Min(0)
  @Max(100)
  density: number;
}