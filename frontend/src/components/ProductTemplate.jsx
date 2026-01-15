import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { asyncupdateuser } from "../store/actions/userActions";

const ProductTemplate = ({ product }) => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.userReducer.users);

  const addtoCartHandler = (product) => {
    const copyusers = { ...users, cart: [...users.cart] };
    const x = copyusers.cart.findIndex((c) => c.product.id == product.id);
    if (x == -1) {
      copyusers.cart.push({ product, quantity: 1 });
    } else {
      copyusers.cart[x] = {
        product,
        quantity: copyusers.cart[x].quantity + 1,
      };
    }
    dispatch(asyncupdateuser(users.id, copyusers));
  };

  return (
    <div className="w-[31%] mr-3 mb-3 border shadow " key={product.id}>
      <img
        className="w-full h-[50vh] object-cover"
        src={product.image}
        alt=""
      />
      <h1>{product.title}</h1>
      <small>{product.description.slice(0, 100)}</small>
      <div className="p-3 mt-3 flex justify-between items-center">
        <p>{product.price}</p>
        <button onClick={() => addtoCartHandler(product)}>Add to Cart</button>
      </div>
      <Link className="block w-1/2 m-auto" to={`/product/${product.id}`}>
        More Info
      </Link>
    </div>
  );
};

export default ProductTemplate;
