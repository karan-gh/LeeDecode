const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function main() {
    const count = await prisma.course.count();

    if (count === 0) {
        await prisma.course.create({
            data: {
                title: "JavaScript",
                description: "Learn JavaScript Debugging",
                displayOrder: 1
            }
        });

        console.log("Courses seeded.");
    } else {
        console.log("Courses already exist.");
    }
}

main()
    .catch((e) => {
        console.error(e);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });