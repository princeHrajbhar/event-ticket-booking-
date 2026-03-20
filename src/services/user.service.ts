import { prisma } from "../../lib/prisma.js";

export const createUser = async (data: {
  name: string;
  email: string;
}) => {
  return prisma.user.create({
    data,
  });
};