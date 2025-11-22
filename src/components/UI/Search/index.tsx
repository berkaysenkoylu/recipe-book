import classes from './Search.module.scss';

import Icon from '../../Icon';

const Search = () => {
    return (
        <div className={classes.Search}>
            <input
                type="text"
                id="search"
                name="search"
                placeholder="Search recipe..."
                className={classes.Search__Input}
            />
            <label htmlFor="search">Search recipe</label>
            <Icon iconName="search" className={classes.Search__Icon} />
        </div>
    );
};

export default Search;
