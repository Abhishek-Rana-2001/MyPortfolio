import LoginForm from "@/components/forms/LoginForm"

const Login = () => {
  return (
    <div className="flex justify-center items-center h-[70vh]">
      <div className="flex flex-col items-center gap-8 bg-white px-6 rounded-lg py-10 shadow-md">
        <h1 className="text-4xl font-semibold">Login</h1>
         <LoginForm />
         <p>Don't have an account? <a href="/signup" className="text-blue-500">Sign up</a></p>
      </div>
    </div>
  )
}

export default Login
