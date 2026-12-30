import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class OrganizationsService {
  constructor(private readonly prisma: PrismaService) {}

  async findOneForUser(organizationId: string, userId: string) {
    const membership = await this.prisma.membership.findUnique({
      where: { organizationId_userId: { organizationId, userId } },
      select: {
        role: true,
        organization: { select: { id: true, name: true, slug: true } },
      },
    });

    if (!membership) {
      throw new NotFoundException('Organization not found');
    }

    return { ...membership.organization, role: membership.role };
  }
}
