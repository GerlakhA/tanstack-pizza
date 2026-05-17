import { Ingredient } from '@/generated/prisma/client'
import { useSet } from '@/hooks'
import { cn } from '@/lib/utils'
import { useState } from 'react'
import { Checkbox } from './ui/checkbox'
import { Input } from './ui/input'
import { Separator } from './ui/separator'

type Props = {
  ingredients?: Ingredient[]
  className?: string
}

export const FilterProducts = ({ ingredients, className }: Props) => {
  const { toggle, has } = useSet<number>()
  const [showAll, setShowAll] = useState(false)
  const [prices, setPrices] = useState({ from: 0, to: 1000 })

  const onChangePrice = (name: 'from' | 'to', value: string) => {
    setPrices({ ...prices, [name]: Number(value) })
  }

  const onChangeIngredient = (id: number) => {
    toggle(id)
  }

  const visibleIngredients = showAll ? ingredients : ingredients?.slice(0, 6)

  return (
    <div className={cn('flex flex-col gap-6 w-64', className)}>
      <h2 className="font-bold text-2xl">Фильтрация</h2>

      <div className="flex flex-col gap-4">
        <p className="font-bold">Цена от и до:</p>
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Input
              type="number"
              placeholder="0"
              min={0}
              max={1000}
              value={prices.from || ''}
              onChange={(e) => onChangePrice('from', e.target.value)}
              className="pr-6"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
              ₽
            </span>
          </div>
          <div className="relative flex-1">
            <Input
              type="number"
              placeholder="1000"
              min={0}
              max={1000}
              value={prices.to || ''}
              onChange={(e) => onChangePrice('to', e.target.value)}
              className="pr-6"
            />
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
              ₽
            </span>
          </div>
        </div>
      </div>

      <Separator className="bg-gray-100" />

      <div className="flex flex-col gap-4">
        <p className="font-bold">Ингредиенты:</p>
        <div className="flex flex-col gap-3 max-h-80 overflow-y-auto pr-2 custom-scrollbar">
          {visibleIngredients?.map((ingredient) => (
            <div key={ingredient.id} className="flex items-center space-x-2">
              <Checkbox
                onCheckedChange={() => onChangeIngredient(ingredient.id)}
                checked={has(ingredient.id)}
                id={`ingredient-${ingredient.id}`}
              />
              <label
                htmlFor={`ingredient-${ingredient.id}`}
                className="text-sm leading-none cursor-pointer flex-1 select-none"
              >
                {ingredient.name}
              </label>
            </div>
          ))}
        </div>

        {ingredients && ingredients.length > 6 && (
          <button
            onClick={() => setShowAll(!showAll)}
            className="text-[#FE5F00] text-sm font-medium hover:opacity-80 transition-opacity text-left"
          >
            {showAll ? '- Свернуть' : '+ Показать все'}
          </button>
        )}
      </div>
    </div>
  )
}
