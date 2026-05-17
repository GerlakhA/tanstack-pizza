import { prisma } from '@/db'
import { createServerFn } from '@tanstack/react-start'
import { toast } from 'sonner'

export const getSearchProducts = createServerFn({
  method: 'GET',
})
  .inputValidator((data: { text: string }) => data)
  .handler(async ({ data }) => {
    try {
      const products = await prisma.product.findMany({
        where: {
          name: {
            contains: data.text,
            mode: 'insensitive',
          },
        },
        take: 5,
      })

      return products
    } catch (error: any) {
      toast.error(error)
    }
  })
