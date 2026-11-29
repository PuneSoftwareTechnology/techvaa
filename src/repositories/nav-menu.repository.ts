import "server-only";
import { prisma } from "@/lib/prisma";
import { courseShortName } from "@/lib/course-short-name";
import type { NavItem } from "@/constants/site";

export const navMenuRepository = {
  /**
   * Courses listed in the header "Courses" dropdown, in admin-set order. Rows
   * whose course is unpublished or deleted are skipped rather than linking to
   * a 404. Label: admin override, else the derived short name, else the title.
   */
  async findCourseLinks(): Promise<NavItem[]> {
    const rows = await prisma.navMenuItem.findMany({
      where: { course: { isPublished: true, deletedAt: null } },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      select: {
        label: true,
        course: { select: { slug: true, title: true } },
      },
    });
    return rows.map(({ label, course }) => ({
      label: label?.trim() || courseShortName(course) || course.title,
      href: `/courses/${course.slug}`,
    }));
  },
};
