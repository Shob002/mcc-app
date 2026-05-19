import { z } from "zod";
import {
  createTRPCRouter,
  publicProcedure,
} from "~/server/api/trpc";

const productInput = z.object({
  name: z.string().min(1),
  category: z.string().min(1),
  price: z.string().optional(),
  image: z.string().optional(),
  description: z.string().min(1),
});

export const productRouter = createTRPCRouter({
  getAll: publicProcedure.query(async ({ ctx }) => {
    return ctx.db.product.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });
  }),

  create: publicProcedure
    .input(productInput)
    .mutation(async ({ ctx, input }) => {
      return ctx.db.product.create({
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
      productInput.extend({
        id: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const { id, ...data } = input;

      return ctx.db.product.update({
        where: {
          id,
        },
        data,
      });
    }),

  delete: publicProcedure
    .input(
      z.object({
        id: z.string(),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      return ctx.db.product.delete({
        where: {
          id: input.id,
        },
      });
    }),
});