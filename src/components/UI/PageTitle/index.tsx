import classes from './PageTitle.module.scss';

interface PageTitlePropsType {
    titleText: string;
    titleType: string;
}

const PageTitle = (props: PageTitlePropsType) => {
    const { titleText, titleType } = props;

    let titleContent = null;

    switch (titleType) {
        case 'Bigger':
            titleContent = <h2>{titleText}</h2>;
            break;
        case 'Big':
            titleContent = <h4>{titleText}</h4>;
            break;
        default:
            break;
    }

    return <header className={classes.PageTitle}>{titleContent}</header>;
};

export default PageTitle;
