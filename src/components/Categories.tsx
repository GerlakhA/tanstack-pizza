import { Category } from '@/generated/prisma/client'
import { useCategoryStore } from '@/hooks/useCategoryStore'
import { cn } from '@/lib/utils'

type Props = {
  categories?: Category[]
}

export const Categories = ({ categories }: Props) => {
  const { activeId, setActiveId } = useCategoryStore()

  const onClick = (id: number, name: string) => {
    setActiveId(id)
    const element = document.getElementById(name)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className={cn('inline-flex gap-1 bg-gray-50 p-1 rounded-2xl')}>
      {categories?.map((category) => (
        <button
          key={category.id}
          onClick={() => onClick(category.id, category.name)}
          className={cn(
            'flex items-center px-5 font-bold h-11 rounded-2xl transition-all duration-200',
            activeId === category.id
              ? 'bg-white shadow-md shadow-gray-200 text-primary'
              : 'text-gray-500 hover:bg-gray-100',
          )}
        >
          {category.name}
        </button>
      ))}
    </div>
  )
}
