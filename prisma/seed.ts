
import { PrismaClient } from "@prisma/client"

const prisma = new PrismaClient()

async function main() {
    const id = "mock-user-id"

    const user = await prisma.user.upsert({
        where: { id },
        update: {},
        create: {
            id,
            name: "Dev User",
            email: "dev@example.com",
            role: "ADMIN",
        },
    })

    console.log({ user })
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
