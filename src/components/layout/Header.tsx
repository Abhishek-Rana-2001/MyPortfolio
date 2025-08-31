import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { MoonStar } from 'lucide-react';

const Header = () => {

  const handleDarkTheme = () => {
    document.documentElement.classList.toggle('dark');
  };

  const handleScrollIntoView = (id:string)=>{
    console.log(id)
     document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }



  return (
    <div className="sticky sm:top-3 top-1 z-50  w-full sm:px-2">
      <div className="p-2 px-4 rounded-xl border bg-white dark:bg-[#171717] flex justify-between max-w-7xl mx-auto items-center shadow-[0_1px_2px_rgba(0,0,0,0.14)]">
        <h1 className="text-xl font-bold">Abhishek Rana</h1>
        <NavigationMenu className="max-md:hidden">
          <NavigationMenuList className="gap-8">
            <NavigationMenuItem>
              <button className={'font-semibold'} onClick={()=>handleScrollIntoView("hero")}>
                Home
              </button>
            </NavigationMenuItem>
             <NavigationMenuItem>
              <button className={'font-medium'} onClick={()=>handleScrollIntoView("services")}>
                Services
              </button>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <button className={'font-medium'} onClick={()=>handleScrollIntoView("projects")}>
                Projects
              </button>
            </NavigationMenuItem>
            <NavigationMenuItem>
              <button className={'font-medium'} onClick={()=>handleScrollIntoView("about")}>
                About
              </button>
            </NavigationMenuItem>
        <button onClick={handleDarkTheme}>
          <MoonStar fill='white' />
        </button>
          </NavigationMenuList>
        </NavigationMenu>
        {/* <div className="flex item-center gap-2">
            <Button
              className="rounded-full cursor-pointer"
              onClick={() => {
                navigate('/login');
              }}
            >
              Login
            </Button>
            <Button
              variant={'secondary'}
              className="rounded-full cursor-pointer"
              onClick={() => {
                navigate('/signup');
              }}
            >
              Signup
            </Button>
          </div> */}

      </div>
    </div>
  );
};

export default Header;
