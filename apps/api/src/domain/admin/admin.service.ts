import { prisma as defaultPrisma, type PrismaClient } from '@waynah/database';
import { aggregatePlaceTimeline } from './timeline-aggregator.js';

export class AdminService {
  private readonly prisma: PrismaClient;

  constructor(prismaClient: PrismaClient = defaultPrisma) {
    this.prisma = prismaClient;
  }

  /**
   * Retrieves all OPEN data conflicts requiring moderation review.
   */
  async getOpenConflicts() {
    return this.prisma.dataConflict.findMany({
      where: { status: 'OPEN' },
      include: {
        place: {
          select: {
            id: true,
            nameAr: true,
            nameEn: true,
            phoneNumber: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Retrieves complete knowledge history and aggregated timeline for a canonical place by ID,
   * including observations, data sources, category, district, governorate, location, conflicts, and branch claims.
   */
  async getPlaceHistory(placeId: string) {
    const place = await this.prisma.place.findUnique({
      where: { id: placeId },
      include: {
        category: true,
        district: {
          include: {
            governorate: true,
          },
        },
        location: true,
        observations: {
          include: {
            dataSource: true,
          },
          orderBy: { createdAt: 'desc' },
        },
        conflicts: {
          orderBy: { createdAt: 'desc' },
        },
        branchClaims: {
          include: {
            business: {
              select: {
                id: true,
                name: true,
                slug: true,
              },
            },
            claimant: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
            reviewer: {
              select: {
                id: true,
                name: true,
                email: true,
              },
            },
          },
          orderBy: { submittedAt: 'desc' },
        },
        business: {
          select: {
            id: true,
            name: true,
            slug: true,
          },
        },
      },
    });

    if (!place) {
      return null;
    }

    const timeline = aggregatePlaceTimeline(place);

    return {
      ...place,
      timeline,
    };
  }

  /**
   * Resolves a DataConflict.
   * On accepting base or conflicting observation, updates the canonical Place attributes.
   */
  async resolveConflict(
    conflictId: string,
    action: 'ACCEPT_BASE' | 'ACCEPT_CONFLICTING' | 'REJECT_BOTH',
    _actorId: string
  ) {
    const conflict = await this.prisma.dataConflict.findUnique({
      where: { id: conflictId },
      include: { place: true },
    });

    if (!conflict) {
      throw new Error('CONFLICT_NOT_FOUND');
    }

    if (conflict.status !== 'OPEN') {
      throw new Error('CONFLICT_ALREADY_RESOLVED');
    }

    let targetStatus = 'RESOLVED';
    if (action === 'REJECT_BOTH') {
      targetStatus = 'REJECTED';
    }

    return await this.prisma.$transaction(async (tx) => {
      let acceptedObsId: string | null = null;
      if (action === 'ACCEPT_BASE') acceptedObsId = conflict.baseObservationId;
      if (action === 'ACCEPT_CONFLICTING') acceptedObsId = conflict.conflictingObservationId;

      if (acceptedObsId) {
        const obs = await tx.placeObservation.findUnique({ where: { id: acceptedObsId } });
        if (obs) {
          const updateData: Record<string, any> = {};
          if (obs.name) updateData.nameAr = obs.name;
          if (obs.phone) updateData.phoneNumber = obs.phone;
          if (obs.categoryId) updateData.categoryId = obs.categoryId;

          if (Object.keys(updateData).length > 0) {
            await tx.place.update({
              where: { id: conflict.placeId },
              data: updateData,
            });
          }
        }
      }

      return await tx.dataConflict.update({
        where: { id: conflictId },
        data: {
          status: targetStatus,
          resolvedAt: new Date(),
        },
      });
    });
  }

  /**
   * Lists reviews for admin moderation, filterable by status (default: FLAGGED).
   */
  async listReviews(statusFilter?: string) {
    const status = statusFilter || 'FLAGGED';
    return this.prisma.review.findMany({
      where: { status: status as any },
      include: {
        user: { select: { id: true, name: true, email: true } },
        business: { select: { id: true, name: true } },
        place: { select: { id: true, nameAr: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  /**
   * Performs administrative moderation action (APPROVE or HIDE) on a Review.
   */
  async moderateReview(reviewId: string, action: 'APPROVE' | 'HIDE', _reason?: string) {
    const review = await this.prisma.review.findUnique({ where: { id: reviewId } });
    if (!review) {
      throw new Error('REVIEW_NOT_FOUND');
    }

    const newStatus = action === 'APPROVE' ? 'PUBLISHED' : 'HIDDEN';
    return this.prisma.review.update({
      where: { id: reviewId },
      data: { status: newStatus as any },
    });
  }

  /**
   * Lists duplicate candidates for admin moderation, filterable by status (default: PENDING).
   */
  async listDuplicateCandidates(statusFilter?: string) {
    const status = statusFilter || 'PENDING';
    return this.prisma.duplicateCandidate.findMany({
      where: { status: status as any },
      include: {
        sourcePlace: { select: { id: true, nameAr: true, nameEn: true, districtId: true } },
        targetPlace: { select: { id: true, nameAr: true, nameEn: true, districtId: true } },
      },
      orderBy: { candidateScore: 'desc' },
    });
  }

  /**
   * Dismisses / Ignores a DuplicateCandidate.
   */
  async ignoreDuplicateCandidate(candidateId: string) {
    const candidate = await this.prisma.duplicateCandidate.findUnique({ where: { id: candidateId } });
    if (!candidate) {
      throw new Error('CANDIDATE_NOT_FOUND');
    }

    return this.prisma.duplicateCandidate.update({
      where: { id: candidateId },
      data: { status: 'IGNORED' },
    });
  }
  /**
   * Lists canonical places for authorized administration with bounded pagination and filters.
   */
  async listPlaces(filters: {
    query?: string;
    status?: string;
    categoryId?: string;
    districtId?: string;
    page: number;
    limit: number;
  }) {
    const where: Record<string, any> = {};

    if (filters.query) {
      where.OR = [
        { nameAr: { contains: filters.query, mode: 'insensitive' } },
        { nameEn: { contains: filters.query, mode: 'insensitive' } },
      ];
    }
    if (filters.status) where.verificationStatus = filters.status;
    if (filters.categoryId) where.categoryId = filters.categoryId;
    if (filters.districtId) where.districtId = filters.districtId;

    const skip = (filters.page - 1) * filters.limit;
    const [total, items] = await Promise.all([
      this.prisma.place.count({ where }),
      this.prisma.place.findMany({
        where,
        include: {
          category: { select: { id: true, nameAr: true, nameEn: true, slug: true } },
          district: {
            select: {
              id: true,
              nameAr: true,
              nameEn: true,
              governorate: { select: { id: true, nameAr: true, nameEn: true } },
            },
          },
          business: { select: { id: true, name: true, slug: true } },
        },
        orderBy: [{ updatedAt: 'desc' }, { id: 'desc' }],
        skip,
        take: filters.limit,
      }),
    ]);

    return {
      items,
      page: filters.page,
      limit: filters.limit,
      total,
      totalPages: Math.ceil(total / filters.limit),
    };
  }

  /**
   * Returns read-only operational metrics for the admin analytics page.
   * Sensitive request metadata (IP, actor ID, free-form metadata) is deliberately excluded.
   */
  async getAnalyticsOverview() {
    const generatedAt = new Date();
    const sevenDaysAgo = new Date(generatedAt.getTime() - 7 * 24 * 60 * 60 * 1000);

    const [
      placesTotal,
      placesVerified,
      placesUnverified,
      businessesTotal,
      categoriesTotal,
      governoratesTotal,
      districtsTotal,
      dataSourcesTotal,
      observationsTotal,
      observationsPending,
      openConflictsTotal,
      reviewsTotal,
      auditEventsLast7Days,
      recentAuditEvents,
    ] = await Promise.all([
      this.prisma.place.count(),
      this.prisma.place.count({ where: { verificationStatus: 'VERIFIED' } }),
      this.prisma.place.count({ where: { verificationStatus: 'UNVERIFIED' } }),
      this.prisma.business.count(),
      this.prisma.category.count(),
      this.prisma.governorate.count(),
      this.prisma.district.count(),
      this.prisma.dataSource.count(),
      this.prisma.placeObservation.count(),
      this.prisma.placeObservation.count({ where: { status: 'PENDING' } }),
      this.prisma.dataConflict.count({ where: { status: 'OPEN' } }),
      this.prisma.review.count(),
      this.prisma.auditLog.count({ where: { createdAt: { gte: sevenDaysAgo } } }),
      this.prisma.auditLog.findMany({
        orderBy: [{ createdAt: 'desc' }, { id: 'desc' }],
        take: 8,
        select: {
          id: true,
          eventType: true,
          action: true,
          actorType: true,
          resourceType: true,
          resourceId: true,
          createdAt: true,
        },
      }),
    ]);

    return {
      generatedAt: generatedAt.toISOString(),
      periodDays: 7,
      summary: {
        placesTotal,
        placesVerified,
        placesUnverified,
        businessesTotal,
        categoriesTotal,
        governoratesTotal,
        districtsTotal,
        dataSourcesTotal,
        observationsTotal,
        observationsPending,
        openConflictsTotal,
        reviewsTotal,
        auditEventsLast7Days,
      },
      recentAuditEvents,
    };
  }


  /** Lists the complete category hierarchy for authorized administration. */
  async listCategories() {
    return this.prisma.category.findMany({
      select: {
        id: true,
        nameAr: true,
        nameEn: true,
        slug: true,
        icon: true,
        parentId: true,
        createdAt: true,
        updatedAt: true,
      },
      orderBy: [{ parentId: 'asc' }, { nameAr: 'asc' }, { id: 'asc' }],
    });
  }

  /**
   * Creates a category after validating its optional parent.
   */
  async createCategory(input: {
    nameAr: string;
    nameEn?: string | null;
    slug: string;
    icon?: string | null;
    parentId?: string | null;
  }) {
    if (input.parentId) {
      const parent = await this.prisma.category.findUnique({ where: { id: input.parentId }, select: { id: true } });
      if (!parent) throw new Error('CATEGORY_PARENT_NOT_FOUND');
    }

    return this.prisma.category.create({
      data: {
        nameAr: input.nameAr,
        nameEn: input.nameEn ?? null,
        slug: input.slug,
        icon: input.icon ?? null,
        parentId: input.parentId ?? null,
      },
    });
  }

  /**
   * Updates a category while preventing self-parenting and hierarchy cycles.
   */
  async updateCategory(
    id: string,
    input: {
      nameAr?: string;
      nameEn?: string | null;
      slug?: string;
      icon?: string | null;
      parentId?: string | null;
    }
  ) {
    const existing = await this.prisma.category.findUnique({ where: { id }, select: { id: true, parentId: true } });
    if (!existing) throw new Error('CATEGORY_NOT_FOUND');

    if (input.parentId !== undefined && input.parentId !== null) {
      if (input.parentId === id) throw new Error('CATEGORY_HIERARCHY_CYCLE');
      let cursor: string | null = input.parentId;
      const visited = new Set<string>();
      while (cursor) {
        if (cursor === id || visited.has(cursor)) throw new Error('CATEGORY_HIERARCHY_CYCLE');
        visited.add(cursor);
        const ancestor: { id: string; parentId: string | null } | null = await this.prisma.category.findUnique({
          where: { id: cursor },
          select: { id: true, parentId: true },
        });
        if (!ancestor) throw new Error('CATEGORY_PARENT_NOT_FOUND');
        cursor = ancestor.parentId;
      }
    }

    return this.prisma.category.update({
      where: { id },
      data: {
        ...(input.nameAr !== undefined ? { nameAr: input.nameAr } : {}),
        ...(input.nameEn !== undefined ? { nameEn: input.nameEn } : {}),
        ...(input.slug !== undefined ? { slug: input.slug } : {}),
        ...(input.icon !== undefined ? { icon: input.icon } : {}),
        ...(input.parentId !== undefined ? { parentId: input.parentId } : {}),
      },
    });
  }

  /**
   * Deletes only an unused leaf category. Referenced categories are never cascaded.
   */
  async deleteCategory(id: string) {
    return this.prisma.$transaction(async (tx) => {
      const category = await tx.category.findUnique({
        where: { id },
        include: { _count: { select: { children: true, places: true, products: true, services: true } } },
      });
      if (!category) throw new Error('CATEGORY_NOT_FOUND');
      const usage = category._count;
      if (usage.children || usage.places || usage.products || usage.services) {
        throw new Error('CATEGORY_IN_USE');
      }
      return tx.category.delete({ where: { id } });
    });
  }


}
