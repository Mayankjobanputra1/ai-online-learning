"use client"
import React from 'react'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Book, Compass, LayoutDashboard, PencilRulerIcon, UserCircle2Icon, WalletCards } from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import AddNewCourseDialog from './AddNewCourseDialog'

const SideBarOptions = [
    {
        title:'Dashboard',
        icon:LayoutDashboard,
        path:'/workspace' 
    },
     {
        title:'My Learning',
        icon:Book,
        path:'/workspace/my-learning' 
    },
     {
        title:'Explore Courses',
        icon:Compass,
        path:'/workspace/explore' 
    },
     {
        title:'Billing',
        icon:WalletCards,
        path:'/workspace/billing' 
    },
     {
        title:'Profile',
        icon:UserCircle2Icon,
        path:'/workspace/profile' 
    },
]

function AppSidebar() {

    const pathname = usePathname()
  return (
    <Sidebar>
      <SidebarHeader className={'p-4'}>
        <div className="flex items-center">
               <Image
                 src="/logo.jpg"
                 alt="Logo"
                 width={100}   
                 height={20}   
                 className="object-contain"
               /> 
               <h2 className="text-2xl font-bold text-blue-700 ml-2">Ai Online Learning</h2>
             </div>
        </SidebarHeader>
      <SidebarContent>
        <SidebarGroup >
          <AddNewCourseDialog>
            <Button>Create New Course</Button>
            </AddNewCourseDialog>
            </SidebarGroup>
        <SidebarGroup>
           <SidebarGroupContent>
            <SidebarMenu>
            {SideBarOptions.map((option,index)=>(
                <SidebarMenuItem key={index}>
                    <SidebarMenuButton asChild className='p-5'>
                        <Link href={option.path} className={`text-[17px]  ${pathname.includes(option.path) && 'text-primary bg-purple-50'}`
                           
                        }>
                        <option.icon  className='h-7 w-7'/>
                        <span>{option.title}</span>
                        </Link>
                    </SidebarMenuButton>
                </SidebarMenuItem>
            ))}
            </SidebarMenu>
         
            </SidebarGroupContent> 
            </SidebarGroup>
      </SidebarContent>
      <SidebarFooter />
    </Sidebar>
  )
}

export default AppSidebar