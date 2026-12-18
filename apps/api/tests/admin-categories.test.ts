import { describe, expect, it, vi } from 'vitest';
import { createServer } from '../src/server.js';
import { securityConfig } from '../src/config/security.config.js';
import { AdminService } from '../src/domain/admin/admin.service.js';
import type { PrismaClient } from '@waynah/database';

function makeCategoryPrisma(overrides: Record<string, unknown> = {}) {
  const category = {
    findUnique: vi.fn(),
    findMany: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
    ...((overrides.category as object) || {}),
  };
  const transaction = vi.fn(async (callback: (tx: any) => Promise<unknown>) =>
    callback({ category })
  );
  return { category, transaction, prisma: { category, $transaction: transaction } as unknown as PrismaClient };
}

describe('Admin category governance service', () => {

  it('returns canonical categories in a stable parent/name order', async () => {
    const mock = makeCategoryPrisma();
    mock.category.findMany.mockResolvedValue([{ id: 'root', nameAr: 'خدمات', parentId: null }]);
    const service = new AdminService(mock.prisma);

    await expect(service.listCategories()).resolves.toHaveLength(1);
    expect(mock.category.findMany).toHaveBeenCalledWith({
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
  });

  it('refuses creation with a missing parent', async () => {
    const mock = makeCategoryPrisma();
    mock.category.findUnique.mockResolvedValue(null);
    const service = new AdminService(mock.prisma);

    await expect(service.createCategory({
      nameAr: 'مطاعم',
      slug: 'restaurants',
      parentId: 'missing-parent',
    })).rejects.toThrow('CATEGORY_PARENT_NOT_FOUND');
    expect(mock.category.create).not.toHaveBeenCalled();
  });

  it('prevents hierarchy cycles when moving a category below its descendant', async () => {
    const mock = makeCategoryPrisma();
    mock.category.findUnique
      .mockResolvedValueOnce({ id: 'root', parentId: null })
      .mockResolvedValueOnce({ id: 'child', parentId: 'root' });
    const service = new AdminService(mock.prisma);

    await expect(service.updateCategory('root', { parentId: 'child' }))
      .rejects.toThrow('CATEGORY_HIERARCHY_CYCLE');
    expect(mock.category.update).not.toHaveBeenCalled();
  });

  it('blocks deletion when any canonical place references the category', async () => {
    const mock = makeCategoryPrisma();
    mock.category.findUnique.mockResolvedValue({
      id: 'category-1',
      slug: 'health',
      _count: { children: 0, places: 2, products: 0, services: 0 },
    });
    const service = new AdminService(mock.prisma);

    await expect(service.deleteCategory('category-1')).rejects.toThrow('CATEGORY_IN_USE');
    expect(mock.transaction).toHaveBeenCalledOnce();
    expect(mock.category.delete).not.toHaveBeenCalled();
  });

  it('deletes only an unused leaf category', async () => {
    const mock = makeCategoryPrisma();
    mock.category.findUnique.mockResolvedValue({
      id: 'category-2',
      slug: 'unused-leaf',
      _count: { children: 0, places: 0, products: 0, services: 0 },
    });
    mock.category.delete.mockResolvedValue({ id: 'category-2', slug: 'unused-leaf' });
    const service = new AdminService(mock.prisma);

    await expect(service.deleteCategory('category-2')).resolves.toMatchObject({ id: 'category-2' });
    expect(mock.category.delete).toHaveBeenCalledWith({ where: { id: 'category-2' } });
  });
});

describe('Admin category route authorization', () => {
  it('denies the system ingestion key access to create, update and delete category routes', async () => {
    const app = createServer({} as PrismaClient);
    const headers = { 'X-API-Key': securityConfig.ingestionApiKey, 'Content-Type': 'application/json' };

    const list = await app.request('/v1/admin/categories', { headers });
    const create = await app.request('/v1/admin/categories', {
      method: 'POST',
      headers,
      body: JSON.stringify({ nameAr: 'مطاعم', slug: 'restaurants' }),
    });
    const update = await app.request('/v1/admin/categories/category-1', {
      method: 'PATCH',
      headers,
      body: JSON.stringify({ nameAr: 'مطاعم محدثة' }),
    });
    const remove = await app.request('/v1/admin/categories/category-1', {
      method: 'DELETE',
      headers,
    });

    expect(list.status).toBe(403);
    expect(create.status).toBe(403);
    expect(update.status).toBe(403);
    expect(remove.status).toBe(403);
  });
});
