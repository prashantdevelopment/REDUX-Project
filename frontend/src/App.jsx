import { useDispatch, useSelector } from "react-redux";

import Mainroutes from "./routes/Mainroutes"
import { useEffect } from "react";
import { asynccurrentuser } from "./store/actions/userActions";
import { asyncloadproducts } from "./store/actions/productActions";
import NavBar from "./components/NavBar";



const App = () => {

  const dispatch = useDispatch();
  const {users} = useSelector((state) => state.userReducer);
  const {products} = useSelector((state) => state.productReducer);
  useEffect(() => {
   !users && dispatch(asynccurrentuser());
   
  }, [users]);

  useEffect(() => {
   products.length == 0 && dispatch(asyncloadproducts());
  }, [products]);

  return (
    <div className="bg-zinc-700 w-screen h-screen px-[10%] overflow-auto">
      <NavBar/>
      <Mainroutes/>
      </div>
  )
}

export default App 