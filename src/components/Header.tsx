'use client'

import { Button } from '@/components/ui'
import { authClient } from '@/lib/auth-client.ts'
import { ShoppingCart } from 'lucide-react'
import AppLogo from './AppLogo.tsx'
import ProfileButton from './ProfileButton.tsx'
import { SearchInput } from './SearchInput.tsx'
import SignInButton from './SignInButton.tsx'

export function Header() {
  const { data: session, isPending } = authClient.useSession()

  return (
    <header className="p-8 flex justify-between items-center bg-white border-b border-[#EDEDED]">
      <AppLogo />
      <div className="w-[750px]">
        <SearchInput />
      </div>

      <div className="flex items-center gap-3">
        {/* <CartButton /> */}
        {session?.user ? <ProfileButton /> : <SignInButton />}
        <Button
          onClick={() => {}}
          variant={'outline'}
          className="flex items-center gap-1"
        >
          <ShoppingCart size={16} />
        </Button>
      </div>
    </header>
  )
}
