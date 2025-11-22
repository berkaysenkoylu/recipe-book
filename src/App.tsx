import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import Layout from './hoc/Layout';
import Home from './pages/Home';

const router = createBrowserRouter([
    {
        path: '/',
        element: <Layout />,
        id: 'root',
        children: [
            { index: true, element: <Home /> },
            // { path: '/auth', element: <Authentication />, loader: checkNotAuthLoader },
            // { path: '/logout', element: <Logout />, loader: checkAuthLoader },
            // { path: '/account', element: <AccountSettings />, loader: checkAuthLoader },
            // { path: '/new-poster', element: <CreatePoster />, loader: checkAuthLoader }
        ],
    },
]);

const App = () => {
    return <RouterProvider router={router} />;
};

export default App;
