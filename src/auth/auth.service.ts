import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from './user.entity';
import { RegisterInput } from './dto/auth.input';
import { LoginInput } from './dto/auth.input';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
    private jwtService: JwtService,
  ) {}

  async register(input: RegisterInput) {
    const existing = await this.userRepository.findOne({ where: { email: input.email } });
    if (existing) throw new ConflictException('Email déjà utilisé');

    const hashed = await bcrypt.hash(input.password, 10);
    const user = this.userRepository.create({ ...input, password: hashed });
    await this.userRepository.save(user);

    const token = this.jwtService.sign({ sub: user.id, role: user.role });
    return { token, user };
  }

  async login(input: LoginInput) {
    const user = await this.userRepository.findOne({ where: { email: input.email } });
    if (!user) throw new UnauthorizedException('Email ou mot de passe incorrect');

    const valid = await bcrypt.compare(input.password, user.password);
    if (!valid) throw new UnauthorizedException('Email ou mot de passe incorrect');

    const token = this.jwtService.sign({ sub: user.id, role: user.role });
    return { token, user };
  }

  async findById(id: number) {
    return this.userRepository.findOne({ where: { id } });
  }
  
  async findAll(): Promise<User[]> {
  return this.userRepository.find({
    select: ['id', 'name', 'email', 'role', 'createdAt'],
  });
}
}