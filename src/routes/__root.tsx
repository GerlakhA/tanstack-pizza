import { TanStackDevtools } from '@tanstack/react-devtools'
import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { TanStackRouterDevtoolsPanel } from '@tanstack/react-router-devtools'
import { scan } from 'react-scan'

import { Categories } from '@/components/Categories'
import { Header } from '@/components/Header'
import { getCategories } from '@/data/categories'
import { authClient } from '@/lib/auth-client'
import { useEffect } from 'react'
import { Toaster } from 'sonner'
import appCss from '../styles.css?url'

export const Route = createRootRoute({
  loader: async () => await getCategories(),
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'TanStack Pizza - Главная',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      {
        rel: 'icon',
        href: '/logo.png',
      },
    ],
  }),

  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const { data: session, isPending } = authClient.useSession()
  const categories = Route.useLoaderData()

  useEffect(() => {
    // Make sure to run this only after hydration
    scan({
      enabled: true,
    })
  }, [])
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {session?.user && <Header />}
        {session?.user && (
          <div className="sticky w-full top-0 shadow-md bg-white p-4">
            <h2 className="font-bold text-4xl ml-8">Все пиццы</h2>

            <div className="flex items-center justify-between ">
              <Categories categories={categories} />
            </div>
          </div>
        )}
        <Toaster />
        {children}
        <TanStackDevtools
          config={{
            position: 'bottom-right',
          }}
          plugins={[
            {
              name: 'Tanstack Router',
              render: <TanStackRouterDevtoolsPanel />,
            },
          ]}
        />
        <Scripts />
      </body>
    </html>
  )
}
