import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto, RegisterDto } from './auth.dto.js';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  async register(dto: RegisterDto) {
    const ada = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (ada) throw new ConflictException('Email sudah terdaftar');

    const password = await bcrypt.hash(dto.password, 10);
    const user = await this.prisma.user.create({
      data: {
        nama: dto.nama,
        jurusan: dto.jurusan,
        email: dto.email,
        password,
      },
    });
    return this.buatSesi(user);
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    const cocok = user ? await bcrypt.compare(dto.password, user.password) : false;
    if (!user || !cocok) {
      throw new UnauthorizedException('Email atau password salah');
    }
    return this.buatSesi(user);
  }

  async profil(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: { id: true, nama: true, email: true, jurusan: true },
    });
    if (!user) throw new UnauthorizedException('Pengguna tidak ditemukan');
    return user;
  }

  private async buatSesi(user: {
    id: number;
    nama: string;
    email: string;
    jurusan: string;
  }) {
    const token = await this.jwt.signAsync({ sub: user.id, nama: user.nama });
    return {
      token,
      user: {
        id: user.id,
        nama: user.nama,
        email: user.email,
        jurusan: user.jurusan,
      },
    };
  }
}