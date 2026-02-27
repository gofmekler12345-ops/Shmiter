import Avatar from "./Avatar.jsx";
import {useContext} from "react";
import {ShmitterContext} from "../utils/context.js";
const Navigation = () => {
    const {user} = useContext(ShmitterContext);
    return (
        <div className={'nav'}>
            <Avatar user={user} size={'small'}/>
        </div>
    );
};

export default Navigation;