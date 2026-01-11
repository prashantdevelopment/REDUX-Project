import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { asyncdeleteuser, asynclogoutuser, asyncupdateuser } from "../../store/actions/userActions";


const UserProfile = () => {


  const {users} = useSelector((state) => state.userReducer);
  console.log( users);
  

  const { register, reset, handleSubmit } = useForm({
    defaultValues: {
      username: users?.username,
      email: users?.email,
      password: users?.password,
     
    },
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const updateUserHandler = (user) => {

    dispatch(asyncupdateuser(users.id, user));
  };

  const LogoutUserHandler = ( ) => {
     dispatch(asynclogoutuser());
    navigate("/login");
  }
  const DeleteHandler = ( ) => {
     dispatch(asyncdeleteuser(users.id));
    navigate("/login");
  }

  return users ? (
    <div>

      <h1 className="font-thin text-5xl text-gray-800">{users?.username}</h1>
      <h1 className="font-thin text-3xl text-gray-800">{users?.email}</h1>



    <hr className="my-10" />
    
    <form
        onSubmit={handleSubmit(updateUserHandler)}
        className="flex flex-col w-full justify-start items-start"
      >
        <input
          {...register("username")}
          className="outline-0 border-b p-2 text-4xl"
          type="text"
          placeholder="username "
        />
        <input
          {...register("email")}
          className="outline-0 border-b p-2 text-4xl"
          type="text"
          placeholder="email"
        />

        <input
          {...register("password")}
          className="outline-0 border-b p-2 text-4xl"
          type="password"
          placeholder="password"
        />

        

        <div className="mt-5 flex gap-x-5"> 
          <button className=" mt-5 px-4 py-2 bg-green-300 text-black rounded">
          Update User
        </button>


         <button type="button"
         onClick={LogoutUserHandler} className=" mt-5 px-4 py-2 bg-red-400 text-black rounded">
          Logout User 
        </button>


         <button type="button"
         onClick={DeleteHandler} className=" mt-5 px-4 py-2 bg-red-600 text-black rounded">
          Delete User 
        </button>
        </div>
      </form>

    </div>
  ) : "LOADING...";
}

export default UserProfile