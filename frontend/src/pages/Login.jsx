import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { Link, useNavigate } from "react-router-dom";
import { asyncloginuser } from "../store/actions/userActions";
import { useDispatch } from "react-redux";

const Login = () => {
   const {register , reset , handleSubmit} = useForm();
   const dispatch = useDispatch()
   const Navigate = useNavigate();
   const LoginHandler = (user) => {
        dispatch(asyncloginuser(user));
        Navigate("/")
       
   }
  return (
    <form onSubmit={handleSubmit(LoginHandler)} 
    className="flex flex-col w-1/2 justify-start items-start">
        
        <input 
        {...register("email")}
        className="outline-0 border-b p-2 text-4xl"
         type="email" 
         placeholder="john@doe.com"/>

        <input 
        {...register("password")}
        className="outline-0 border-b p-2 text-4xl"
         type="password" 
         placeholder="*******"/>

         <button className=" mt-5 px-4 py-2 bg-pink-500 text-black rounded">Login User</button>
        <p className="mt-5">Don't have an account?
            <Link className="text-blue-600" to="/register">Register</Link>
        </p>
        

    </form>
  )
}

export default Login