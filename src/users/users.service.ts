import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
  ) {}

  // Crear usuario nuevo
  async create(createUserDto: any) {
    return await this.usersRepository.save(createUserDto);
  }

  // Buscar por Email 
  async findOneByEmail(email: string) {
    return await this.usersRepository.findOneBy({ email });
  }

  // Buscar por ID
  async findOneById(id: number) {
    return await this.usersRepository.findOneBy({ id });
  }
}