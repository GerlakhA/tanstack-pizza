import { prisma } from '@/db'
import { createServerFn } from '@tanstack/react-start'
import { toast } from 'sonner'

export const getIngredients = createServerFn({
  method: 'GET',
}).handler(async () => {
  try {
    const categories = await prisma.ingredient.findMany()

    return categories
  } catch (error: any) {
    toast.error(error)
  }
})
