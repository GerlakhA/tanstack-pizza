import { Button } from '@/components/ui'
import { authClient } from '@/lib/auth-client'
import { Link, useNavigate } from '@tanstack/react-router'
import { LogOut, User } from 'lucide-react'
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover'

const ProfileButton = () => {
  const navigate = useNavigate()

  const menuItems = [
    { label: 'Заказы', linkTo: '/orders' },
    { label: 'Настройки', linkTo: '/settings' },
    {
      label: 'Выйти',
      action: () =>
        authClient.signOut({
          fetchOptions: {
            onSuccess: () => {
              navigate({ to: '/login' })
            },
          },
        }),
    },
  ]
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          onClick={() => {}}
          variant={'outline'}
          className="flex items-center gap-1 cursor-pointer"
        >
          <User size={16} />
          Профиль
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-28 bg-white">
        <ul className="flex flex-col gap-4 items-center">
          {menuItems.map((item, index) => (
            <li
              key={index}
              className="flex items-center p-2 gap-2 hover:text-[#FE5F00] hover:bg-[#FFFAF6] font-semibold text-[14px] cursor-pointer"
              {...(item.action ? { onClick: item.action } : {})}
            >
              {item.linkTo && <Link to={item.linkTo}>{item.label}</Link>}
              {!item.linkTo && (
                <>
                  {' '}
                  <LogOut size={18} /> {item.label}
                </>
              )}
            </li>
          ))}
        </ul>
      </PopoverContent>
    </Popover>
  )
}

export default ProfileButton
