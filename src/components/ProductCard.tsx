import { Ingredient, Product } from '@/generated/prisma/client'
import { Plus } from 'lucide-react'
import { Button } from './ui'

type Props = {
  product: Product
  ingredients: Ingredient[]
  price: number
}

export const ProductCard = ({ product, ingredients, price }: Props) => {
  return (
    <div className="p-4">
      {/* <Link href={`/product/${product.id}`}> */}
      <div className="flex justify-center p-6 bg-[#FFF7EE] rounded-lg h-[265px]">
        <img
          src={product.imageUrl}
          width={215}
          height={215}
          alt={product.name}
        />
      </div>
      {/* </Link> */}

      <h3 className="mb-1 mt-3 font-bold">{product.name}</h3>
      <div className="flex flex-wrap items-center h-[55px] mb-4">
        {ingredients.map((ingredient, idx) => (
          <p key={ingredient.id} className="text-[12px] text-gray-400">
            {idx !== ingredients.length - 1
              ? `${ingredient.name}, `
              : ingredient.name}
          </p>
        ))}
      </div>

      <div className="flex justify-between items-center mt-4">
        <span className="text-[20px]">от {price} ₽</span>

        <Button
          variant={'secondary'}
          className="text-[#FE5F00] font-bold bg-[#FFF7EE]"
        >
          <Plus size={20} className="mr-1" />
          Добавить
        </Button>
      </div>
    </div>
  )
}
