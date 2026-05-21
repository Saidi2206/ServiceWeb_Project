import { Test, TestingModule } from '@nestjs/testing';
import { VehiclesService } from '../vehicles.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Vehicle } from '../vehicle.entity';
import { GpsPosition } from '../gps-position.entity';
import { NotFoundException } from '@nestjs/common';

const mockVehicle: Vehicle = {
  id: 1,
  plate: 'TU-123-AB',
  brand: 'Toyota',
  model: 'Corolla',
  active: true,
  createdAt: new Date(),
};

const mockVehicleRepo = {
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOne: jest.fn(),
};

const mockGpsRepo = {
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
};

describe('VehiclesService', () => {
  let service: VehiclesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        VehiclesService,
        { provide: getRepositoryToken(Vehicle), useValue: mockVehicleRepo },
        { provide: getRepositoryToken(GpsPosition), useValue: mockGpsRepo },
      ],
    }).compile();

    service = module.get<VehiclesService>(VehiclesService);
  });

  afterEach(() => jest.clearAllMocks());

  describe('create', () => {
    it('doit créer un véhicule', async () => {
      mockVehicleRepo.create.mockReturnValue(mockVehicle);
      mockVehicleRepo.save.mockResolvedValue(mockVehicle);

      const result = await service.create({
        plate: 'TU-123-AB',
        brand: 'Toyota',
        model: 'Corolla',
      });

      expect(result).toEqual(mockVehicle);
      expect(mockVehicleRepo.save).toHaveBeenCalled();
    });
  });

  describe('findAll', () => {
    it('doit retourner la liste des véhicules', async () => {
      mockVehicleRepo.find.mockResolvedValue([mockVehicle]);
      const result = await service.findAll();
      expect(result).toHaveLength(1);
      expect(result[0].plate).toBe('TU-123-AB');
    });
  });

  describe('findOne', () => {
    it('doit retourner un véhicule par id', async () => {
      mockVehicleRepo.findOne.mockResolvedValue(mockVehicle);
      const result = await service.findOne(1);
      expect(result).toEqual(mockVehicle);
    });

    it('doit lever NotFoundException si véhicule introuvable', async () => {
      mockVehicleRepo.findOne.mockResolvedValue(null);
      await expect(service.findOne(99)).rejects.toThrow(NotFoundException);
    });
  });

  describe('addPosition', () => {
    it('doit enregistrer une position GPS', async () => {
      const mockPosition = {
        id: 1,
        latitude: 36.819,
        longitude: 10.165,
        vehicleId: 1,
        recordedAt: new Date(),
      };
      mockVehicleRepo.findOne.mockResolvedValue(mockVehicle);
      mockGpsRepo.create.mockReturnValue(mockPosition);
      mockGpsRepo.save.mockResolvedValue(mockPosition);

      const result = await service.addPosition({
        vehicleId: 1,
        latitude: 36.819,
        longitude: 10.165,
      });

      expect(result.latitude).toBe(36.819);
      expect(mockGpsRepo.save).toHaveBeenCalled();
    });
  });
});