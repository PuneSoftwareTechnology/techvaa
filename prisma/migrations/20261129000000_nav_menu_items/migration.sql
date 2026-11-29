-- CreateTable
CREATE TABLE "nav_menu_items" (
    "id" TEXT NOT NULL,
    "courseId" TEXT NOT NULL,
    "label" TEXT,
    "sortOrder" INTEGER NOT NULL DEFAULT 0,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "nav_menu_items_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "nav_menu_items_courseId_key" ON "nav_menu_items"("courseId");

-- CreateIndex
CREATE INDEX "nav_menu_items_sortOrder_idx" ON "nav_menu_items"("sortOrder");

-- AddForeignKey
ALTER TABLE "nav_menu_items" ADD CONSTRAINT "nav_menu_items_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;


-- Seed the menu with the courses the header listed before it became editable
-- (the old NAV_COURSES constant). Slugs missing from the DB are skipped.
INSERT INTO "nav_menu_items" ("id", "courseId", "label", "sortOrder", "updatedAt")
SELECT gen_random_uuid()::text, c."id", v."label", v."sortOrder", CURRENT_TIMESTAMP
FROM (
    VALUES
        ('sap-fico-s4hana-course', 'SAP FICO', 0),
        ('sap-mm-s4hana-course', 'SAP MM', 1),
        ('sap-sd-s4hana-course', 'SAP SD', 2),
        ('sap-pp-s4hana-course', 'SAP PP', 3),
        ('sap-ewm-course', 'SAP EWM', 4),
        ('sap-co-s4hana-course', 'SAP CO', 5),
        ('sap-abap-s4hana-course', 'SAP ABAP', 6),
        ('sap-btp-course', 'SAP BTP', 7),
        ('sap-analytics-cloud-course', 'SAP SAC', 8)
) AS v("slug", "label", "sortOrder")
JOIN "courses" c ON c."slug" = v."slug" AND c."deletedAt" IS NULL;
