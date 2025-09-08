import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '../ui/input';
import { useForm } from 'react-hook-form';
import z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '../ui/button';

const contactFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name is Required"
  }).max(100),
  email: z.email({
    message: "Invalid email address"
  }),
  message: z.string().min(10, {
    message: "Message must be at least 10 characters long"
  }).max(1000),
});

const ContactForm = () => {

  const form = useForm<z.infer<typeof contactFormSchema>>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const handleSubmit = async(data: z.infer<typeof contactFormSchema>) => {
    console.log(data)
    form.reset()
  };


  return (
       
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)} action="" className="space-y-4 pt-2 px-6 pb-2">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter your name" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input {...field} placeholder="Enter your email" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea {...field} placeholder="Enter your message" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full cursor-pointer">Send Message</Button>
            </form>
          </Form>
  );
};

export default ContactForm;



// import { Dialog, DialogContent, DialogFooter, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
// import { Input } from '../ui/input';
// import { Button } from '../ui/button';
// import { useForm } from 'react-hook-form';
// import z from 'zod';
// import { zodResolver } from '@hookform/resolvers/zod';
// import { Textarea } from '@/components/ui/textarea';
// import { useState } from 'react';

// const contactFormSchema = z.object({
//   name: z.string().min(2, {
//     message: "Name must be at least 2 characters long"
//   }).max(100),
//   email: z.email(),
//   message: z.string().min(10, {
//     message: "Message must be at least 10 characters long"
//   }).max(1000),
// });

// const ContactForm = () => {
//   const [open, setOpen] = useState(false);

//   const form = useForm<z.infer<typeof contactFormSchema>>({
//     resolver: zodResolver(contactFormSchema),
//     defaultValues: {
//       name: '',
//       email: '',
//       message: '',
//     },
//   });

//   const handleSubmit = async(data: z.infer<typeof contactFormSchema>) => {
//     console.log(data)
//     setOpen(false);
//     form.reset()
//   };


//   return (
//     <Dialog open={open} onOpenChange={setOpen} >
//       <DialogTrigger asChild className=''>
//         <Button className='cursor-pointer'> 🚀 Get Started</Button>
//       </DialogTrigger>
//       <DialogContent >
//       <DialogTitle className='text-center pt-2'>Get in Touch</DialogTitle>
//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(handleSubmit)} action="" className="space-y-4 pt-2 px-6 pb-2">
//             <FormField
//               control={form.control}
//               name="name"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Name</FormLabel>
//                   <FormControl>
//                     <Input {...field} placeholder="Enter your name" />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />

//             <FormField
//               control={form.control}
//               name="email"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Email</FormLabel>
//                   <FormControl>
//                     <Input {...field} placeholder="Enter your email" />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//             <FormField
//               control={form.control}
//               name="message"
//               render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Message</FormLabel>
//                   <FormControl>
//                     <Textarea {...field} placeholder="Enter your message" />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )}
//             />
//             <DialogFooter className="flex sm:justify-center">
//               <Button type="submit">Send Message</Button>
//             </DialogFooter>
//           </form>
//         </Form>
//       </DialogContent>
//     </Dialog>
//   );
// };

// export default ContactForm;
