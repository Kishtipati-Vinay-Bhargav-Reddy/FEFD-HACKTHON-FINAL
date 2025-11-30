import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from './Pages/Home/Home';
import Books from "./Pages/Browsebook/Books";
import AddBooks from "./Pages/Addbooks/AddBooks";
import Feedback from "./Pages/Feedback/Feedback";
import BookDetail from "./Pages/Bookdetail/BookDetail";
import Error from "./Pages/Error/Error";
import BookPage from "./Components/BookPage";
import Login from "./Pages/Login/Login";
import RequireAuth from "./Components/RequireAuth";

const router = createBrowserRouter([
    {
        path:'/',
        element: <RequireAuth><App /></RequireAuth>,
        children:[
            { path:'/', element:<Home /> },
            { path:'/browsebook', element:<Books /> },
            { path:'/addbooks', element:<AddBooks /> },
            { path:'/feedback', element:<Feedback /> },
            { path:'/book/:id', element:<BookDetail /> },
            { path:'/books/:catergory', element:<BookPage /> }
        ],
        errorElement:<Error />
    },
    {
      path: '/login',
      element: <Login />
    }
]);

export default router;