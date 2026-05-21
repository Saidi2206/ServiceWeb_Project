import { Test, TestingModule } from '@nestjs/testing';
import { AuthService } from '../auth.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { JwtService } from '@nestjs/jwt';
import { User, UserRole } from '../user.entity';
import { ConflictException, UnauthorizedException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

const mockUser: User = {
  id: 1,
  name: 'Test User',
  email: 'test@test.com',
  password: 'hashed_password',
  role: UserRole.OPERATOR,
  createdAt: new Date(),
};

const mockUserRepository = {
  findOne: jest.fn(),
  create: jest.fn(),
  save: jest.fn(),
};

const mockJwtService = {
  sign: jest.fn().mockReturnValue('mock_token'),
};

describe('AuthService', () => {
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        { provide: getRepositoryToken(User), useValue: mockUserRepository },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
  });

  afterEach(() => jest.clearAllMocks());

  describe('register', () => {
    it('doit créer un utilisateur et retourner un token', async () => {
      mockUserRepository.findOne.mockResolvedValue(null);
      mockUserRepository.create.mockReturnValue(mockUser);
      mockUserRepository.save.mockResolvedValue(mockUser);

      const result = await service.register({
        name: 'Test User',
        email: 'test@test.com',
        password: '123456',
      });

      expect(result.token).toBe('mock_token');
      expect(result.user).toEqual(mockUser);
      expect(mockUserRepository.save).toHaveBeenCalled();
    });

    it('doit lever une erreur si email déjà utilisé', async () => {
      mockUserRepository.findOne.mockResolvedValue(mockUser);

      await expect(
        service.register({
          name: 'Test',
          email: 'test@test.com',
          password: '123456',
        }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('login', () => {
    it('doit retourner un token si credentials valides', async () => {
      const hashed = await bcrypt.hash('123456', 10);
      mockUserRepository.findOne.mockResolvedValue({
        ...mockUser,
        password: hashed,
      });

      const result = await service.login({
        email: 'test@test.com',
        password: '123456',
      });

      expect(result.token).toBe('mock_token');
    });

    it('doit lever une erreur si email introuvable', async () => {
      mockUserRepository.findOne.mockResolvedValue(null);

      await expect(
        service.login({ email: 'wrong@test.com', password: '123456' }),
      ).rejects.toThrow(UnauthorizedException);
    });

    it('doit lever une erreur si mot de passe incorrect', async () => {
      const hashed = await bcrypt.hash('correct_password', 10);
      mockUserRepository.findOne.mockResolvedValue({
        ...mockUser,
        password: hashed,
      });

      await expect(
        service.login({ email: 'test@test.com', password: 'wrong_password' }),
      ).rejects.toThrow(UnauthorizedException);
    });
  });
});