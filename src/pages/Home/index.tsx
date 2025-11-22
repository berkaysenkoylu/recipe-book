import PageTitle from '../../components/UI/PageTitle';
import Search from '../../components/UI/Search';

import classes from './Home.module.scss';

const Home = () => {
    return (
        <section className={classes.Home}>
            <PageTitle titleText="Recipe Book" titleType="Bigger" />

            <Search />
        </section>
    );
};

export default Home;
