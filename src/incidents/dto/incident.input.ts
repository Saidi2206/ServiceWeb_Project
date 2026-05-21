import { InputType, Field } from '@nestjs/graphql';
import { IsNotEmpty } from 'class-validator';
import { IncidentType, IncidentStatus } from '../incident.entity';

@InputType()
export class CreateIncidentInput {
  @Field()
  @IsNotEmpty()
  title: string;

  @Field()
  @IsNotEmpty()
  description: string;

  @Field(() => IncidentType)
  type: IncidentType;

  @Field()
  @IsNotEmpty()
  location: string;
}

@InputType()
export class UpdateIncidentStatusInput {
  @Field()
  id: number;

  @Field(() => IncidentStatus)
  status: IncidentStatus;
}