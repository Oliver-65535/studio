'use client'
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
} from '@/components/ui/sidebar'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import ModelImporter from '@/components/controls/model-importer'
import LightingControls from '@/components/controls/lighting-controls'
import MaterialControls from '@/components/controls/material-controls'
import DesignAdvisor from '@/components/controls/design-advisor'

const VisuHomeIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 21.9999H2V19.9999H22V21.9999Z" fill="currentColor"/>
        <path d="M18 17.9999H6V10.9999C6 10.5119 6.223 10.0519 6.611 9.73591L11.611 6.23591C11.841 6.05991 12.159 6.05991 12.389 6.23591L17.389 9.73591C17.777 10.0519 18 10.5119 18 10.9999V17.9999Z" fill="hsl(var(--primary))"/>
        <path d="M20 9.99991H4V7.99991C4 6.34291 5.343 4.99991 7 4.99991H8V2.99991H10V4.99991H14V2.99991H16V4.99991H17C18.657 4.99991 20 6.34291 20 7.99991V9.99991Z" fill="currentColor"/>
    </svg>
)

export default function MainSidebar() {
  return (
    <Sidebar>
      <SidebarHeader className="group-data-[collapsible=icon]:hidden">
        <div className="flex items-center gap-2">
          <VisuHomeIcon />
          <span className="font-semibold text-lg">VisuHome</span>
        </div>
      </SidebarHeader>
      <SidebarContent className="p-0">
        <Accordion type="multiple" defaultValue={['models', 'ai-advisor']} className="w-full">
          <AccordionItem value="models">
            <AccordionTrigger className="px-4 text-base">3D Models</AccordionTrigger>
            <AccordionContent className="px-4">
              <ModelImporter />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="lighting">
            <AccordionTrigger className="px-4 text-base">Lighting</AccordionTrigger>
            <AccordionContent className="px-4">
              <LightingControls />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="materials">
            <AccordionTrigger className="px-4 text-base">Materials</AccordionTrigger>
            <AccordionContent className="px-4">
              <MaterialControls />
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="ai-advisor">
            <AccordionTrigger className="px-4 text-base">AI Design Advisor</AccordionTrigger>
            <AccordionContent className="px-4">
              <DesignAdvisor />
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </SidebarContent>
      <SidebarFooter className="group-data-[collapsible=icon]:hidden">
        <div className="flex items-center gap-2 p-2 rounded-md bg-muted">
          <Avatar className="h-9 w-9">
            <AvatarImage src="https://picsum.photos/seed/user/100/100" alt="User" />
            <AvatarFallback>GU</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="font-semibold text-sm">Guest User</span>
            <span className="text-xs text-muted-foreground">Welcome!</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
