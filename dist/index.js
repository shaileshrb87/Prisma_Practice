import { PrismaClient } from "@prisma/client";
const client = new PrismaClient;
async function create_User() {
    const user1 = await client.user.findFirst({
        where: {
            id: 1
        },
        include: {
            todos: true
        }
    });
    console.log(user1);
}
create_User();
//# sourceMappingURL=index.js.map