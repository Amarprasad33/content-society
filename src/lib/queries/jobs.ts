import "server-only";
import prisma from "@/config/prisma.config";

/**
 * Newest listings for the landing page, plus the total for "See all N roles".
 * `fetchedAt` is the reference time for "2 days ago" labels, so the labels match
 * the moment this data was read rather than whenever a component re-renders.
 */
export async function getLatestJobs(limit = 3) {
  const [jobs, total] = await Promise.all([
    prisma.job.findMany({
      orderBy: { createdAt: "desc" },
      take: limit,
      select: {
        id: true,
        title: true,
        orgName: true,
        orgLogo: true,
        type: true,
        experience: true,
        Salary: true,
        currency: true,
        requiredSkills: true,
        createdAt: true,
      },
    }),
    prisma.job.count(),
  ]);
  return { jobs, total, fetchedAt: Date.now() };
}

export type LatestJob = Awaited<ReturnType<typeof getLatestJobs>>["jobs"][number];
