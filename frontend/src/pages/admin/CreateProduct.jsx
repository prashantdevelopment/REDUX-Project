
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { nanoid } from "@reduxjs/toolkit";
import { useDispatch } from "react-redux";
import { asynccreateproduct } from "../../store/actions/productActions";


const CreateProduct = () => {
   const {register , reset , handleSubmit} = useForm();
   const navigate = useNavigate();
   const dispatch = useDispatch()
   const CreateProfileHandler = (product) => {
        product.id =nanoid()
        console.log(product);
        navigate("/products")
        dispatch(asynccreateproduct(product));
   }
  return (
    <form onSubmit={handleSubmit(CreateProfileHandler)} 
    className="flex flex-col w-1/2 justify-start items-start">
        <input 
        {...register("image")}
        className="outline-0 border-b p-2 text-4xl"
         type="url" 
         placeholder="image url"/>
        <input 
        {...register("title")}
        className="outline-0 border-b p-2 text-4xl"
         type="text" 
         placeholder="title"/>

        <input 
        {...register("price")}
        className="outline-0 border-b p-2 text-4xl"
         type="number" 
         placeholder="0$"/>

        <textarea 
        {...register("description")}
        className="outline-0 border-b p-2 text-4xl"
         placeholder="description"/> 

         <input 
        {...register("category")}
        className="outline-0 border-b p-2 text-4xl"
         type="text" 
         placeholder="category"/>
        

         <button className=" mt-5 px-4 py-2 bg-pink-500 text-black rounded">Create Product</button>
        

    </form>
  )
}

export default CreateProduct