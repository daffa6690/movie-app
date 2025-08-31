import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/utils/hash"; 

const prisma = new PrismaClient();

async function main() {
  await prisma.favorite.deleteMany({});
  await prisma.user.deleteMany({});

  
  const hashed = await hashPassword("secret123");

  const user = await prisma.user.create({
    data: {
      email: "user@mail.com",
      password: hashed,
      name: "User Satu",
    },
  });

  const favorites = [
    { movieId: 755898, order: 0 },
    { movieId: 911430, order: 1 },
    { movieId: 1151334, order: 2 },
  ];

  for (const fav of favorites) {
    await prisma.favorite.create({
      data: { ...fav, userId: user.id },
    });
  }

  console.log("Seed done ✅");
}

main().finally(() => prisma.$disconnect());
