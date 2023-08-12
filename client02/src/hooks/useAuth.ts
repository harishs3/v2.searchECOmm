/*//import { useAuth0 } from '@auth0/nextjs-auth0';
import { handleAuth } from '@auth0/nextjs-auth0';

export default handleAuth();



const useAuth = () => {
  const { isAuthenticated, isLoading, loginWithRedirect } = handleAuth();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // If the Auth0 SDK has finished loading and the user is authenticated, set isLoggedIn to true
    if (!isLoading && isAuthenticated) {
      setIsLoggedIn(true);
    }
  }, [isLoading, isAuthenticated]);

  const handleLogin = () => {
    // Redirect the user to the login page
    loginWithRedirect();
  };

  return { isLoggedIn, handleLogin };
};

export default useAuth;
*/