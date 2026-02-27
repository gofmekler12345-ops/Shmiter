import {useContext} from "react";
import {ShmitterContext} from "../utils/context.js";

const Avatar = ({size}) => {
    const {user, changeAvatar} = useContext(ShmitterContext);
    return (
        <div>
        <img
            onClick={()=>{
                const url=prompt("Enter a Avatar URL");
                changeAvatar(url);
            }}
            className={`user-avatar ${size ?? ''}`} src={user.avatar} alt={user.name} />

        </div>

    );
};

export default Avatar;