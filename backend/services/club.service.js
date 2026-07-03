const prisma = require("../db/prismaClient");
const httpError = require("../utils/httpError");

async function listClubs() {
    return prisma.club.findMany();
}

async function updateClubDetails(clubId, { description, bannerUrl }) {
    const club = await prisma.club.findUnique({ where: { id: clubId } });
    if (!club) throw httpError(404, "Club not found");

    return prisma.club.update({
        where: { id: clubId },
        data: {
            description: description ?? club.description,
            banner_url: bannerUrl ?? club.banner_url,
        },
    });
}

module.exports = { listClubs, updateClubDetails };
