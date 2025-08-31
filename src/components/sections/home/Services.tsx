import { Card, CardContent, CardTitle } from '@/components/ui/card';
import Wrapper from '@/components/wrappers/Wrapper';
import { fadeInFromBottomVariants} from '@/lib/animations/commonAnimations';
import { Cloud, Globe, Server, ShoppingCart, Smartphone, TrendingUp } from 'lucide-react';
import { motion, type Variants } from 'motion/react';

const services = [
  {
    id: 1,
    title: 'Web Development',
    icon: <Globe className="ml-6" size={35} strokeWidth={1.4} />,
    description:
      'Custom websites and web applications built with modern technologies like React, Node.js, and MongoDB.',
    tags: ['Frontend', 'Backend', 'Full Stack'],
  },
  {
    id: 2,
    title: 'Mobile-Friendly Design',
    icon: <Smartphone className="ml-6" size={35} strokeWidth={1.4} />,
    description: 'Responsive, mobile-first designs that ensure a smooth experience across devices.',
    tags: ['Responsive UI', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    id: 3,
    title: 'API Development & Integration',
    icon: <Server className="ml-6" size={35} strokeWidth={1.4} />,
    description: 'RESTful and GraphQL APIs designed for scalability and secure data exchange.',
    tags: ['Express.js', 'GraphQL', 'Third-Party APIs'],
  },
  {
    id: 4,
    title: 'E-Commerce Solutions',
    icon: <ShoppingCart className="ml-6" size={35} strokeWidth={1.4} />,
    description:
      'Custom online stores with product filters, cart, and secure payment gateway integration.',
    tags: ['Stripe', 'MongoDB', 'React'],
  },
  {
    id: 5,
    title: 'Performance & SEO Optimization',
    icon: <TrendingUp className="ml-6" size={35} strokeWidth={1.4} />,
    description:
      'Fast, SEO-friendly websites optimized for search engines and better user experience.',
    tags: ['Lighthouse', 'Core Web Vitals', 'SEO'],
  },
  {
    id: 6,
    title: 'Deployment & Cloud Hosting',
    icon: <Cloud className="ml-6" size={35} strokeWidth={1.4} />,
    description: 'End-to-end deployment on cloud platforms like AWS, Vercel, and Google Cloud.',
    tags: ['CI/CD', 'Docker', 'Cloudflare'],
  },
];

const cardVariants:Variants = {
  hidden: { opacity: 0, x: 80 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.6,
      ease: 'easeOut',
      delayChildren:2
    },
  }),
};

const Services = () => {
  return (
    <Wrapper id='services' className='pt-20'>
      <motion.h2 variants={fadeInFromBottomVariants} initial="initial" whileInView={"animate"} viewport={{once:true, margin:"0px 0px -100px 0px"}} className="md:text-3xl text-xl font-semibold text-center underline">How I Can Help You</motion.h2>
      <div className="grid grid-cols-[repeat(auto-fill,minmax(350px,1fr))] gap-5 mt-8 max-sm:px-2">
        {services.map((service, index) => {
          return (
            <motion.div
            className=''
              key={service.id}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }} // only first time when 20% visible
            >
              <Card className="gap-6 justify-between py-8 h-full">
                {service.icon}
                <CardTitle className="md:text-3xl text-2xl font-semibold text-start px-6">
                  {service.title}
                  <div className="flex justify-start mt-2 flex-wrap gap-2">
                    {service.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-200 text-gray-800 dark:bg-gray-800 dark:text-gray-200 text-xs font-medium mr-2 px-2.5 py-0.5 rounded-xl flex shrink-0"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardTitle>
                <CardContent className="space-y-4 text-start">
                  <p className="md:text-lg text-sm text-start leading-[1.4] tracking-tight text-black/70 dark:text-white/70">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </Wrapper>
  );
};

export default Services;
