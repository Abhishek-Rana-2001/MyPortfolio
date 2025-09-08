import Hero from "@/components/sections/home/Hero"
import Services from "@/components/sections/home/Services"
import Projects from "../components/sections/home/Projects"
import About from "@/components/sections/home/About"
import Contact from "@/components/sections/home/Contact"

const Home = () => {
  return (
    <div className="w-full flex items-center flex-col gap-4">
      <Hero />
      <Services />
      <About />
      <Projects />
      <Contact />
    </div>
  )
}

export default Home
