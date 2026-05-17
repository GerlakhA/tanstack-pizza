import { prisma } from '@/db'
import { createServerFn } from '@tanstack/react-start'
import { toast } from 'sonner'

export const getCategories = createServerFn({
  method: 'GET',
}).handler(async () => {
  try {
    const categories = await prisma.category.findMany()

    return categories
  } catch (error: any) {
    toast.error(error)
  }
})

export const getCategoriesWithProducts = createServerFn({
  method: 'GET',
}).handler(async () => {
  try {
    const categories = await prisma.category.findMany({
      include: {
        products: {
          include: {
            ingredients: true,
            items: true,
          },
        },
      },
    })

    return categories
  } catch (error: any) {
    toast.error(error)
  }
})
