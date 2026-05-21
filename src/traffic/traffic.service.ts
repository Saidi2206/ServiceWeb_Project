import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Zone, TrafficLevel } from './zone.entity';
import { CreateZoneInput, UpdateDensityInput } from './dto/traffic.input';

@Injectable()
export class TrafficService {
  constructor(
    @InjectRepository(Zone)
    private zoneRepo: Repository<Zone>,
  ) {}

  async createZone(input: CreateZoneInput): Promise<Zone> {
    const zone = this.zoneRepo.create(input);
    return this.zoneRepo.save(zone);
  }

  async findAll(): Promise<Zone[]> {
    return this.zoneRepo.find();
  }

  async findOne(id: number): Promise<Zone> {
    const zone = await this.zoneRepo.findOne({ where: { id } });
    if (!zone) throw new NotFoundException(`Zone #${id} introuvable`);
    return zone;
  }

  async updateDensity(input: UpdateDensityInput): Promise<Zone> {
    const zone = await this.findOne(input.zoneId);
    zone.density = input.density;
    zone.level = this.calculateLevel(input.density);
    return this.zoneRepo.save(zone);
  }

  async getCongestedZones(): Promise<Zone[]> {
    return this.zoneRepo.find({ where: { level: TrafficLevel.HIGH } });
  }

  private calculateLevel(density: number): TrafficLevel {
    if (density >= 70) return TrafficLevel.HIGH;
    if (density >= 40) return TrafficLevel.MEDIUM;
    return TrafficLevel.LOW;
  }
}