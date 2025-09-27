import { MouseEventHandler } from "react";

type props = {
    name: string,
    onClick: MouseEventHandler<HTMLDivElement>,
    isDelete?: boolean
}

function Button({ name, onClick, isDelete }: props) {
    return (
        <div className={!isDelete? "button" : "delete-button"} onClick={onClick} >{name}</div>
    );
}

export default Button;