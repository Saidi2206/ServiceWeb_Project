import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Incident } from './incident.entity';
import { CreateIncidentInput, UpdateIncidentStatusInput } from './dto/incident.input';

@Injectable()
export class IncidentsService {
  constructor(
    @InjectRepository(Incident)
    private incidentRepo: Repository<Incident>,
  ) {}

  async create(input: CreateIncidentInput): Promise<Incident> {
    const incident = this.incidentRepo.create(input);
    return this.incidentRepo.save(incident);
  }

  async findAll(): Promise<Incident[]> {
    return this.incidentRepo.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: number): Promise<Incident> {
    const incident = await this.incidentRepo.findOne({ where: { id } });
    if (!incident) throw new NotFoundException(`Incident #${id} introuvable`);
    return incident;
  }

  async updateStatus(input: UpdateIncidentStatusInput): Promise<Incident> {
    const incident = await this.findOne(input.id);
    incident.status = input.status;
    return this.incidentRepo.save(incident);
  }
}