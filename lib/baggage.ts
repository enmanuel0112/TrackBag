import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export const baggageSelect = {
  id: true,
  code: true,
  ownerName: true,
  flightNumber: true,
  origin: true,
  destination: true,
  status: true,
  description: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.BaggageSelect;

export type BaggageSummary = Prisma.BaggageGetPayload<{
  select: typeof baggageSelect;
}>;

export function getBaggageForUser(userId: string) {
  return prisma.baggage.findMany({
    where: { userId },
    select: baggageSelect,
    orderBy: { createdAt: "desc" },
  });
}

export function getBaggageByIdForUser(id: string, userId: string) {
  return prisma.baggage.findFirst({
    where: { id, userId },
    select: baggageSelect,
  });
}

export async function getDashboardData(userId: string) {
  const [total, recent, statusCounts] = await Promise.all([
    prisma.baggage.count({ where: { userId } }),
    prisma.baggage.findMany({
      where: { userId },
      select: baggageSelect,
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.baggage.groupBy({
      by: ["status"],
      where: { userId },
      _count: { status: true },
    }),
  ]);

  return {
    total,
    recent,
    statusCounts: statusCounts.reduce<Record<string, number>>((acc, item) => {
      acc[item.status] = item._count.status;
      return acc;
    }, {}),
  };
}
