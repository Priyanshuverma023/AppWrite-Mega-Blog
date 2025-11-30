import { useDispatch } from 'react-redux';
import authService from '../../appwrite/auth';
import { logout } from '../../store/authSlice';

function LogoutBtn() {
  const dispatch = useDispatch();

  const logoutHandler = () => {
    authService
      .logout()
      .then(() => dispatch(logout()))
      .catch((error) => console.error(error));
  };

  return (
    <button
     onClick={logoutHandler}
      className="px-3 py-1 rounded-md bg-red-500 text-white hover:bg-red-600 transition"
     
    >
      Logout
    </button>
  );
}

export default LogoutBtn;
