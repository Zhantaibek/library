import { faker } from '@faker-js/faker';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const AUTHOR_COUNT = 500;
// const ROOT_CATEGORY_COUNT = 10; 
const SUBCATEGORY_PER_ROOT = 5;
const BOOK_COUNT = 10000;
const BATCH_SIZE = 500;

const ROOT_CATEGORY_NAMES = [
  'Literature',
  'Science',
  'History',
  'Technology',
  'Art',
  'Philosophy',
  'Biography',
  'Travel',
  'Education',
  'Business',
];

async function clearDatabase(): Promise<void> {
  await prisma.book.deleteMany();
  await prisma.category.deleteMany();
  await prisma.author.deleteMany();
}

async function seedAuthors(): Promise<number[]> {
  console.log(`Creating ${AUTHOR_COUNT} authors...`);
  const authorIds: number[] = [];

  for (let i = 0; i < AUTHOR_COUNT; i += BATCH_SIZE) {
    const batch = Array.from({ length: Math.min(BATCH_SIZE, AUTHOR_COUNT - i) }, (_, j) => ({
      fullName: faker.person.fullName(),
      email: faker.internet.email({ firstName: `author${i + j}`, lastName: faker.string.alphanumeric(8) }),
      birthdate: faker.date.birthdate({ min: 25, max: 80, mode: 'age' }),
    }));

    await prisma.author.createMany({ data: batch, skipDuplicates: true });

    const created = await prisma.author.findMany({
      where: { email: { in: batch.map((a) => a.email) } },
      select: { id: true },
      orderBy: { id: 'asc' },
    });

    authorIds.push(...created.map((a) => a.id));
  }

  return authorIds;
}

async function seedCategories(): Promise<number[]> {
  console.log('Creating categories with hierarchy...');
  const categoryIds: number[] = [];

  for (const name of ROOT_CATEGORY_NAMES) {
    const root = await prisma.category.create({
      data: {
        name,
        description: faker.lorem.sentence(),
      },
    });
    categoryIds.push(root.id);

    for (let i = 0; i < SUBCATEGORY_PER_ROOT; i++) {
      const child = await prisma.category.create({
        data: {
          name: `${name} - ${faker.word.noun()}`,
          description: faker.lorem.sentence(),
          parentId: root.id,
        },
      });
      categoryIds.push(child.id);
    }
  }

  return categoryIds;
}

async function seedBooks(authorIds: number[], categoryIds: number[]): Promise<void> {
  console.log(`Creating ${BOOK_COUNT} books...`);

  for (let i = 0; i < BOOK_COUNT; i += BATCH_SIZE) {
    const batchSize = Math.min(BATCH_SIZE, BOOK_COUNT - i);
    const books = Array.from({ length: batchSize }, () => ({
      title: faker.lorem.words({ min: 2, max: 6 }),
      description: faker.lorem.paragraph(),
      content: faker.lorem.paragraphs({ min: 2, max: 5 }),
      publishedYear: faker.number.int({ min: 1950, max: 2025 }),
      authorId: faker.helpers.arrayElement(authorIds),
      categoryId: faker.helpers.arrayElement(categoryIds),
    }));

    await prisma.book.createMany({ data: books });

    if ((i + batchSize) % 2000 === 0 || i + batchSize === BOOK_COUNT) {
      console.log(`  ${i + batchSize}/${BOOK_COUNT} books created`);
    }
  }
}

async function main(): Promise<void> {
  console.log('Starting database seed...');
  const start = Date.now();

  await clearDatabase();

  const authorIds = await seedAuthors();
  const categoryIds = await seedCategories();
  await seedBooks(authorIds, categoryIds);

  const [authors, categories, books] = await Promise.all([
    prisma.author.count(),
    prisma.category.count(),
    prisma.book.count(),
  ]);

  const elapsed = ((Date.now() - start) / 1000).toFixed(1);
  console.log('\nSeed completed!');
  console.log(`  Authors:    ${authors}`);
  console.log(`  Categories: ${categories}`);
  console.log(`  Books:      ${books}`);
  console.log(`  Time:       ${elapsed}s`);
}

main()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
