import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class PostsService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(q?: string) {
    return this.prisma.post.findMany({
      where: q
        ? {
            OR: [
              { judul: { contains: q, mode: 'insensitive' } },
              { kategori: { contains: q, mode: 'insensitive' } },
            ],
          }
        : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const post = await this.prisma.post.findUnique({ where: { id } });
    if (!post) throw new NotFoundException('Postingan tidak ditemukan');
    return post;
  }

  create(data: {
    judul: string;
    isi: string;
    kategori: string;
    penulis?: string;
  }) {
    return this.prisma.post.create({ data });
  }

  async update(
    id: number,
    data: { judul?: string; isi?: string; kategori?: string },
  ) {
    await this.findOne(id);
    return this.prisma.post.update({ where: { id }, data });
  }

  async toggleRepost(id: number) {
    const post = await this.findOne(id);
    return this.prisma.post.update({
      where: { id },
      data: { reposted: !post.reposted },
    });
  }

  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.post.delete({ where: { id } });
  }

  async stats() {
    const total = await this.prisma.post.count();
    const perKategori = await this.prisma.post.groupBy({
      by: ['kategori'],
      _count: { _all: true },
    });
    return {
      total,
      perKategori: perKategori.map((k) => ({
        kategori: k.kategori,
        jumlah: k._count._all,
      })),
    };
  }
}