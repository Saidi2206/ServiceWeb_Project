import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Vehicle } from './vehicle.entity';
import { GpsPosition } from './gps-position.entity';
import { CreateVehicleInput, AddGpsPositionInput } from './dto/vehicle.input';

@Injectable()
export class VehiclesService {
  constructor(
    @InjectRepository(Vehicle)
    private vehicleRepo: Repository<Vehicle>,
    @InjectRepository(GpsPosition)
    private gpsRepo: Repository<GpsPosition>,
  ) {}

  async create(input: CreateVehicleInput): Promise<Vehicle> {
    const vehicle = this.vehicleRepo.create(input);
    return this.vehicleRepo.save(vehicle);
  }

  async findAll(): Promise<Vehicle[]> {
    return this.vehicleRepo.find();
  }

  async findOne(id: number): Promise<Vehicle> {
    const vehicle = await this.vehicleRepo.findOne({ where: { id } });
    if (!vehicle) throw new NotFoundException(`Véhicule #${id} introuvable`);
    return vehicle;
  }

  async addPosition(input: AddGpsPositionInput): Promise<GpsPosition> {
    await this.findOne(input.vehicleId);
    const position = this.gpsRepo.create(input);
    return this.gpsRepo.save(position);
  }

  async getHistory(vehicleId: number): Promise<GpsPosition[]> {
    await this.findOne(vehicleId);
    return this.gpsRepo.find({
      where: { vehicleId },
      order: { recordedAt: 'DESC' },
    });
  }
}