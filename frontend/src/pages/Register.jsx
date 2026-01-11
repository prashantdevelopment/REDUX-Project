import { useForm } from "react-hook-form";
import { nanoid } from "nanoid";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { asyncregisteruser } from "../store/actions/userActions";

const Register = () => {
   const {register , reset , handleSubmit} = useForm();
   const navigate = useNavigate();
   const dispatch = useDispatch()
   const RegisterHandler = (user) => {
        user.id =nanoid()
        user.isAdmin = false
        user.cart = []
        dispatch(asyncregisteruser(user));
        navigate("/login")
   }
  return (
    <form onSubmit={handleSubmit(RegisterHandler)} 
    className="flex flex-col w-1/2 justify-start items-start">
        <input 
        {...register("username")}
        className="outline-0 border-b p-2 text-4xl"
         type="text" 
         placeholder="John-Doe"/>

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

         <button className=" mt-5 px-4 py-2 bg-pink-500 text-black rounded">Register User</button>
        <p className="mt-5">Already have an account?
            <Link className="text-blue-600" to="/login">Login</Link>
        </p>
        

    </form>
  )
}

export default Register