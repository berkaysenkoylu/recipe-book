import classes from './Toolbar.module.scss';

const Toolbar = () => {
    return (
        <nav className={classes.ToolbarWrapper}>
            <div className={classes.Toolbar}>
                <span>Recipe Book</span>

                {/* <div className={classes.Toolbar__Main}>
                    <NavigationList
                        isAuth={props.isAuth}
                        status={props.userStatus}
                        navigationList={navigationList}
                    />
                </div> */}
            </div>
        </nav>
    );
};

export default Toolbar;
