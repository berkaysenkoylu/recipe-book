import { Fragment } from 'react';
import { Outlet } from 'react-router-dom';

import Toolbar from '../../components/Navigation/Toolbar';

const Layout = () => {
    return (
        <Fragment>
            <Toolbar />

            <div>
                <Outlet />
            </div>
        </Fragment>
    );
};

export default Layout;
