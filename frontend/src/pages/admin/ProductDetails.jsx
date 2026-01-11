import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { asyncdeleteproduct, asyncupdateproduct } from "../../store/actions/productActions";



const ProductDetails = () => {
  const { id } = useParams();
  const {
    productReducer: {products},
    userReducer:{users},
  } = useSelector((state) => state);
  const product = products?.find((product) => product.id == id);

  

  const { register, reset, handleSubmit } = useForm({
    defaultValues: {
      image: product?.image,
      title: product?.title,
      price: product?.price,
      description: product?.description,
      category: product?.category,
    },
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const updateProductHandler = (product) => {

    dispatch(asyncupdateproduct(id, product));
  };

  const DeleteHandler = ( ) => {
     dispatch(asyncdeleteproduct(id));
    navigate("/products");
  }
  return product ? (
    <>
      <div className="w-full flex">
        <img className="w-1/2 h-1/2 object-cover" src={product.image} alt="" />
        <div className="w-1/2 h-1/2 px-5">
          <h1 className="text-5xl font-bold mb-3">{product.title}</h1>
          <h2 className="text-xl font-semibold mb-10 text-green-500">
            ${product.price}
          </h2>
          <p className="mb-3">{product.description}</p>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">
            Add to Cart
          </button>
          <div>
            <button></button>
          </div>
        </div>
      </div>
      <hr />
      {users && users?.isAdmin &&  <form
        onSubmit={handleSubmit(updateProductHandler)}
        className="flex flex-col w-full justify-start items-start"
      >
        <input
          {...register("image")}
          className="outline-0 border-b p-2 text-4xl"
          type="url"
          placeholder="image url"
        />
        <input
          {...register("title")}
          className="outline-0 border-b p-2 text-4xl"
          type="text"
          placeholder="title"
        />

        <input
          {...register("price")}
          className="outline-0 border-b p-2 text-4xl"
          type="number"
          placeholder="0$"
        />

        <textarea
          {...register("description")}
          className="outline-0 border-b p-2 text-4xl"
          placeholder="description"
        />

        <input
          {...register("category")}
          className="outline-0 border-b p-2 text-4xl"
          type="text"
          placeholder="category"
        />

        <button className=" mt-5 px-4 py-2 bg-green-300 text-black rounded">
          Update Product
        </button>
         <button type="button"
         onClick={DeleteHandler} className=" mt-5 px-4 py-2 bg-red-500 text-black rounded">
          Delete Product
        </button>
      </form>}
     
     
    </>
  ) : (
    <h1 className="text-4xl text-white">Loading</h1>
  );
};

export default ProductDetails;
