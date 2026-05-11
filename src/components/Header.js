import { useDispatch, useSelector } from "react-redux";
import classes from "./Header.module.css";
import { authSliceActions } from "./../store/authSlice";
const Header = () => {
  const dispatch = useDispatch();
  const isAuth = useSelector(state => state.authSlice.isAuth);

  function handleSignOut() {
    dispatch(authSliceActions.signOut());
  }
  return (
    <header className={classes.header}>
      <h1>Redux Auth</h1>
      <nav>
        <ul>
          {isAuth && (
            <>
              <li>
                <button type="button" className={classes.navLink}>
                  My Products
                </button>
              </li>
              <li>
                <button type="button" className={classes.navLink}>
                  My Sales
                </button>
              </li>
              <li>
                <button onClick={handleSignOut}>Logout</button>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
