import { Test, TestingModule } from '@nestjs/testing';
import { IncidentsService } from '../incidents.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Incident, IncidentType, IncidentStatus } from '../incident.entity';
import { NotFoundException } from '@nestjs/common';

const mockIncident: Incident = {
  id: 1,
  title: 'Accident Bourguiba',
  description: 'Collision entre 2 voitures',
  type: IncidentType.ACCIDENT,
  status: IncidentStatus.REPORTED,
  location: 'Avenue Habib Bourguiba',
  createdAt: new Date(),
  updatedAt: new Date(),
};

const mockIncidentRepo = {
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
};

describe('IncidentsService', () => {
  let service: IncidentsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        IncidentsService,
        { provide: getRepositoryToken(Incident), useValue: mockIncidentRepo },
      ],
    }).compile();

    service = module.get<IncidentsService>(IncidentsService);
  });

  afterEach(() => jest.clearAllMocks());

  describe('create', () => {
    it('doit créer un incident', async () => {
      mockIncidentRepo.create.mockReturnValue(mockIncident);
      mockIncidentRepo.save.mockResolvedValue(mockIncident);

      const result = await service.create({
        title: 'Accident Bourguiba',
        description: 'Collision entre 2 voitures',
        type: IncidentType.ACCIDENT,
        location: 'Avenue Habib Bourguiba',
      });

      expect(result.status).toBe(IncidentStatus.REPORTED);
      expect(mockIncidentRepo.save).toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('doit retourner tous les incidents', async () => {
      mockIncidentRepo.find.mockResolvedValue([mockIncident]);
      const result = await service.findAll();
      expect(result).toHaveLength(1);
    });
  });

  describe('updateStatus', () => {
    it('doit mettre à jour le statut', async () => {
      mockIncidentRepo.findOne.mockResolvedValue(mockIncident);
      mockIncidentRepo.save.mockResolvedValue({
        ...mockIncident,
        status: IncidentStatus.RESOLVED,
      });

      const result = await service.updateStatus({
        id: 1,
        status: IncidentStatus.RESOLVED,
      });

      expect(result.status).toBe(IncidentStatus.RESOLVED);
    });

    it('doit lever NotFoundException si incident introuvable', async () => {
      mockIncidentRepo.findOne.mockResolvedValue(null);
      await expect(
        service.updateStatus({ id: 99, status: IncidentStatus.RESOLVED }),
      ).rejects.toThrow(NotFoundException);
    });
  });
});