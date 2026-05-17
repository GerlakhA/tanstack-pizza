import { CategoryProducts } from '@/components/CategoryProducts'
import { FilterProducts } from '@/components/FilterProducts'
import { getCategories, getCategoriesWithProducts } from '@/data/categories'
import { getIngredients } from '@/data/ingredients'
import { authMiddleware } from '@/middleware/authMiddleware'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: App,
  loader: async () =>
    await Promise.all([
      getCategories(),
      getCategoriesWithProducts(),
      getIngredients(),
    ]),
  pendingComponent: () => <>loading...</>,
  pendingMs: 3000,
  server: {
    middleware: [authMiddleware],
  },
})

function App() {
  const [categories, categoriesWithProducts, ingredients] =
    Route.useLoaderData()

  return (
    <div className="min-h-screen p-20">
      {/* <div className="sticky w-full top-0 shadow-md bg-white p-4">
        <h1 className="font-bold text-4xl">Все пиццы</h1>

        <div className="flex items-center justify-between ">
          <Categories categories={categories} />
        </div>
      </div> */}

      <div className="flex gap-10">
        <FilterProducts ingredients={ingredients} />
        <div className="flex flex-col mt-11">
          {categoriesWithProducts?.map(
            (category) =>
              category.products.length > 0 && (
                <CategoryProducts
                  key={category.id}
                  id={category.id}
                  title={category.name}
                  products={category.products}
                />
              ),
          )}
        </div>
      </div>
    </div>
  )
}
