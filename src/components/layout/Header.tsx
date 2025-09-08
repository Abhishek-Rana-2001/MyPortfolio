import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from '@/components/ui/navigation-menu';
import { MoonStar } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DropdownNav } from '../ui/dropdownnav';

const Header = () => {
const [activeSection, setActiveSection] = useState<string>("hero");
  const handleDarkTheme = () => {
    document.documentElement.classList.toggle('dark');
  };

  const handleScrollIntoView = (id:string)=>{
    console.log(id)
     document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

   useEffect(() => {
    const sections = ["hero", "services", "projects", "about"];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        threshold: 0.5, // 50% of the section should be visible
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el) observer.unobserve(el);
      });
    };
  }, []);

  const navItems = [
    { id: "hero", label: "Home" },
    { id: "services", label: "Services" },
    { id: "about", label: "About" },
    { id: "projects", label: "Projects" },
  ];



 return (
    <div className="sticky sm:top-3 top-1 z-50 w-full sm:px-2">
      <div className="p-2 px-4 rounded-xl border bg-white dark:bg-[#171717] flex justify-between max-w-7xl mx-auto items-center shadow-[0_1px_2px_rgba(0,0,0,0.14)]">
        <h1 className="text-xl font-bold">Abhishek Rana</h1>
        <NavigationMenu className="max-md:hidden">
          <NavigationMenuList className="gap-8">
            {navItems.map((item) => (
              <NavigationMenuItem key={item.id}>
                <button
                  onClick={() => handleScrollIntoView(item.id)}
                  className={`cursor-pointer transition-colors ${
                    activeSection === item.id
                      ? "font-bold text-black dark:text-white"
                      : "font-medium text-gray-500 dark:text-gray-400"
                  }`}
                >
                  {item.label}
                </button>
              </NavigationMenuItem>
            ))}
            <button onClick={handleDarkTheme}>
              <MoonStar fill="white" />
            </button>
          </NavigationMenuList>
        </NavigationMenu>

        <DropdownNav />
      </div>
    </div>
  );
};

export default Header;
