import classes from './Icon.module.scss';

interface IconPropsType {
    iconName: string;
    className?: string;
}

const Icon = (props: IconPropsType) => {
    const { iconName, className } = props;

    const classList = [classes.Icon];
    if (className) {
        classList.push(className);
    }

    return (
        <span className={classList.join(' ')}>
            <svg>
                <use xlinkHref={`/images/sprite.svg#icon-${iconName}`}></use>
            </svg>
        </span>
    );
};

export default Icon;
