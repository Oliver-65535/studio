import { SidebarTrigger } from '@/components/ui/sidebar'
import { Button } from '@/components/ui/button'

const VisuHomeIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 21.9999H2V19.9999H22V21.9999Z" fill="currentColor"/>
        <path d="M18 17.9999H6V10.9999C6 10.5119 6.223 10.0519 6.611 9.73591L11.611 6.23591C11.841 6.05991 12.159 6.05991 12.389 6.23591L17.389 9.73591C17.777 10.0519 18 10.5119 18 10.9999V17.9999Z" fill="hsl(var(--primary))"/>
        <path d="M20 9.99991H4V7.99991C4 6.34291 5.343 4.99991 7 4.99991H8V2.99991H10V4.99991H14V2.99991H16V4.99991H17C18.657 4.99991 20 6.34291 20 7.99991V9.99991Z" fill="currentColor"/>
    </svg>
)


export default function Header() {
  return (
    <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
      <div className="flex items-center gap-2 font-semibold">
        <VisuHomeIcon />
        <span className="">VisuHome</span>
      </div>
      <div className="ml-auto md:hidden">
        <SidebarTrigger asChild>
            <Button variant="outline" size="icon" />
        </SidebarTrigger>
      </div>
    </header>
  )
}
