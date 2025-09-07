import DropdownLinks from "./DropdownLinks"
import ThemeToggle from "./ThemeToggle"
import { UserButton } from "@clerk/nextjs"

function Navbar() {
  return (
    <nav className=" py-4 bg-muted sm:px-16 lg:px-24 px-4 flex items-center justify-between">
      <div>
        <DropdownLinks/>
      </div>
      <div className="flex items-center gap-x-4">
        <ThemeToggle/>
        <UserButton afterSignOutUrl="/"/>
      </div>
    </nav>
  )
}

export default Navbar