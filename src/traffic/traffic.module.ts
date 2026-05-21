import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Zone } from './zone.entity';
import { TrafficService } from './traffic.service';
import { TrafficResolver } from './traffic.resolver';

@Module({
  imports: [TypeOrmModule.forFeature([Zone])],
  providers: [TrafficService, TrafficResolver],
})
export class TrafficModule {}