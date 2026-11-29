import "server-only";
import { cached } from "@/lib/data-cache";
import { navMenuRepository } from "@/repositories/nav-menu.repository";

/** Header menu reads, cached across requests — see lib/data-cache.ts. */
export const navMenuService = {
  getCourseLinks: cached("navMenu.getCourseLinks", () =>
    navMenuRepository.findCourseLinks(),
  ),
};
