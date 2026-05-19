import { z } from "zod";
import {
  createTRPCRouter,
  publicProcedure,
} from "~/server/api/trpc";

export const productRouter = createTRPCRouter({

  getAll: publicProcedure.query(async ({ ctx }) => {
    return await ctx.db.product.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  }),

  create: publicProcedure
    .input(
      z.object({
        name: z.string(),
        category: z.string(),
        price: z.string().optional(),
        image: z.string().optional(),
        description: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      return await ctx.db.product.create({
        data: {
          name: input.name,
          category: input.category,
          price: input.price,
          image: input.image,
          description: input.description,
        },
      });
    }),

  update: publicProcedure
    .input(
      z.object({
        id: z.string(),
        name: z.string(),
        category: z.string(),
        price: z.string().optional(),
        image: z.string().optional(),
        description: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      return await ctx.db.product.update({
        where: {
          id: input.id,
        },
        data: {
          name: input.name,
          category: input.category,
          price: input.price,
          image: input.image,
          description: input.description,
        },
      });
    }),

  delete: publicProcedure
    .input(
      z.object({
        id: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      return await ctx.db.product.delete({
        where: {
          id: input.id,
        },
      });
    }),

});