import { useDispatch, useSelector } from "react-redux";
import { asyncupdateuser } from "../store/actions/userActions";


const Cart = () => {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.userReducer.users);
  const products = useSelector((state) => state.productReducer.products);

  const IncreaseQuantityHandler = (index, product) => {
    const copyusers = { ...users, cart: [...users.cart] };

    copyusers.cart[index] = {
     ...copyusers.cart[index],
      quantity: copyusers.cart[index].quantity + 1,
    }
    dispatch(asyncupdateuser(users.id, copyusers));
  }

  const DecreaseQuantityHandler = (index, product) => {
    const copyusers = { ...users, cart: [...users.cart] };
    if (users.cart[index].quantity > 0) {
      copyusers.cart[index] = {
        ...copyusers.cart[index],
        quantity: copyusers.cart[index].quantity - 1,
      }
    } else {
      copyusers.cart.splice(index, 1);
    }
   

  dispatch(asyncupdateuser(users.id, copyusers));

}





const cartItems = users.cart.map((c, index) => {
  return (
    <li className="flex items-center justify-between mb-10 bg-gray-900 p-2 rounded" key={c.product.id}>
      <img
        className="mr-10 w-[10vmax] h-[10vmax] object-cover"
        src={c.product.image}
        alt=""
      />
      <span>{c.product.title}</span>
      <span>Price: {c.product.price}</span>
      <p>
        <button onClick={() => DecreaseQuantityHandler(index, c)} className="text-xl">-</button>
        <span className="mx-3 p-1 rounded bg-gray-800">{c.quantity}</span>
        <button onClick={() => IncreaseQuantityHandler(index, c)} className="text-lg">+</button>
      </p>
    </li>
  );
});
return <ul>{cartItems}</ul>;
};

export default Cart;
