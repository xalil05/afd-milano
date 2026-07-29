import { prisma } from "./prisma";

export async function checkStock(
  productId: string,
  size: string,
  quantity: number
): Promise<{ available: boolean; maxQty: number }> {
  const sizeRecord = await prisma.productSize.findUnique({
    where: { productId_size: { productId, size } },
  });

  if (!sizeRecord || !sizeRecord.isActive) {
    return { available: false, maxQty: 0 };
  }

  return {
    available: sizeRecord.stockQty >= quantity,
    maxQty: sizeRecord.stockQty,
  };
}

export async function reserveStock(
  productId: string,
  size: string,
  quantity: number
): Promise<boolean> {
  const result = await prisma.productSize.updateMany({
    where: {
      productId,
      size,
      stockQty: { gte: quantity },
    },
    data: {
      stockQty: { decrement: quantity },
    },
  });

  return result.count > 0;
}

export async function releaseStock(
  productId: string,
  size: string,
  quantity: number
): Promise<void> {
  await prisma.productSize.updateMany({
    where: { productId, size },
    data: { stockQty: { increment: quantity } },
  });
}
