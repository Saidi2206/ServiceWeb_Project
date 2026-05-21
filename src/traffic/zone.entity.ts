import { ObjectType, Field, ID, Float, registerEnumType } from '@nestjs/graphql';
import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

export enum TrafficLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
}

registerEnumType(TrafficLevel, { name: 'TrafficLevel' });

@ObjectType()
@Entity('zones')
export class Zone {
  @Field(() => ID)
  @PrimaryGeneratedColumn()
  id: number;

  @Field()
  @Column()
  name: string;

  @Field(() => Float)
  @Column('decimal', { precision: 10, scale: 7 })
  latitude: number;

  @Field(() => Float)
  @Column('decimal', { precision: 10, scale: 7 })
  longitude: number;

  @Field(() => Float)
  @Column('decimal', { precision: 5, scale: 2, default: 0 })
  density: number;

  @Field(() => TrafficLevel)
  @Column({ type: 'enum', enum: TrafficLevel, default: TrafficLevel.LOW })
  level: TrafficLevel;

  @Field()
  @CreateDateColumn()
  createdAt: Date;
}