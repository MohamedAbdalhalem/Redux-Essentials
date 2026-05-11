import { Fragment } from "react/jsx-runtime";
import Counter from "./components/Counter";
import Header from "./components/Header";
import Auth from "./components/Auth";
import { useSelector } from "react-redux";
import UserProfile from './components/UserProfile';

function App() {
  const isAuth = useSelector(state => state.authSlice.isAuth)
  return (
    <Fragment>
      <Header />
      {!isAuth && <Auth />}
      {isAuth && <UserProfile/>}
      <Counter />
    </Fragment>
  );
}

export default App;
