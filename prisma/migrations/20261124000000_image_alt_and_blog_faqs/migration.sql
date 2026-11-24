-- Alt text for each blog image (featured + the three content-block photos).
-- Nullable, so existing rows are unaffected; the site falls back to the
-- blog/section title when no alt text is set.
ALTER TABLE "blogs" ADD COLUMN "featuredImageAlt" TEXT,
ADD COLUMN "primaryImageAlt" TEXT,
ADD COLUMN "secondaryImageAlt" TEXT,
ADD COLUMN "tertiaryImageAlt" TEXT;

-- Alt text for the course image (falls back to the course title when null).
ALTER TABLE "courses" ADD COLUMN "imageAlt" TEXT;

-- FAQs attachable to blogs (implicit M2M, mirrors _CourseFaqs).
-- CreateTable
CREATE TABLE "_BlogFaqs" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_BlogFaqs_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE INDEX "_BlogFaqs_B_index" ON "_BlogFaqs"("B");

-- AddForeignKey
ALTER TABLE "_BlogFaqs" ADD CONSTRAINT "_BlogFaqs_A_fkey" FOREIGN KEY ("A") REFERENCES "blogs"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_BlogFaqs" ADD CONSTRAINT "_BlogFaqs_B_fkey" FOREIGN KEY ("B") REFERENCES "faqs"("id") ON DELETE CASCADE ON UPDATE CASCADE;
