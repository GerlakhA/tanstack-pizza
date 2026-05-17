import { Ingredient, Product } from '@/generated/prisma/client'
import { useIntersectionObserver } from '@/hooks'
import { useCategoryStore } from '@/hooks/useCategoryStore'
import { cn } from '@/lib/utils'
import { useEffect, useRef } from 'react'
import { ProductCard } from './ProductCard'

type ExtendedProduct = Product & {
  ingredients: Ingredient[]
  items: Array<{
    id: number
    price: number
    size: number | null
    pizzaType: number | null
    productId: number
  }>
}

type Props = {
  id: number
  products: ExtendedProduct[]
  title: string
}

export const CategoryProducts = ({ id, products, title }: Props) => {
  const setActiveId = useCategoryStore((state) => state.setActiveId)
  const ref = useRef(null)

  const { entries } = useIntersectionObserver(ref, {
    threshold: 0.4,
  })

  useEffect(() => {
    if (entries?.[0]?.isIntersecting) {
      setActiveId(id)
    }
  }, [entries, id, setActiveId])

  return (
    <div id={title} ref={ref} className="scroll-mt-[160px]">
      <h2 className="font-extrabold text-3xl mb-5">{title}</h2>
      <div className={cn('grid md:grid-cols-2 xl:grid-cols-3 gap-[30px]')}>
        {products?.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            price={product?.items ? product?.items[0].price : 490}
            ingredients={product?.ingredients}
          />
        ))}
      </div>
    </div>
  )
}
