import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { asyncupdateuser } from "../store/actions/userActions";


const Products = () => {
  const dispatch = useDispatch();
  // const product = useSelector((state) => state.productReducer.products);
  // const {
  //   userReducer: { users },
  //   productReducer: { products },
  // } = useSelector((state) => state);
  const users = useSelector((state) => state.userReducer.users);
  const products = useSelector((state) => state.productReducer.products);


  const addtoCartHandler = (product) => {
    const copyusers = { ...users, cart: [...users.cart]  };
    const x = copyusers.cart.findIndex((c) => c.product.id == product.id);
    if (x == -1) {
      copyusers.cart.push({ product, quantity: 1 });
    } else {
      copyusers.cart[x] = {
        product,
        quantity: copyusers.cart[x].quantity + 1,
      }
    }
    dispatch(asyncupdateuser(users.id, copyusers ));
  };

  const renderProducts = products.map((product) => {
    return (
      <div className="w-[31%] mr-3 mb-3 border shadow " key={product.id}>
        <img
          className="w-full h-[30vh] object-cover"
          src={product.image}
          alt=""
        />
        <h1>{product.title}</h1>
        <small>{product.description.slice(0, 100)}</small>
        <div className="p-3 mt-3 flex justify-between items-center">
          <p>{product.price}</p>
          <button onClick={() => addtoCartHandler(product)}>
            Add to Cart
          </button>
        </div>
        <Link className="block w-1/2 m-auto" to={`/product/${product.id}`}>
          More Info
        </Link>
      </div>
    );
  });
  return products.length > 0 ? (
    <div className="  flex  overflow-auto flex-wrap ">{renderProducts}</div>
  ) : (
    <h1 className="text-4xl text-white">No Products Found</h1>
  );
};

export default Products;
