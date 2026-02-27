import Avatar from "./Avatar.jsx";
import {useContext} from "react";
import {ShmitterContext} from "../utils/context.js";

const Stats = () => {
    const {user, stats, changeName, changeFollowers, changeFollowing} = useContext(ShmitterContext);

    return (
        <div className={'user-stats'}>
            <div onClick={() => {
                const name = prompt("Enter a Nickname");
                changeName(name);
            }}>
                <Avatar/>
                {user.name}

            </div>
            <div className={'stats'}>
                <div onClick={() => {
                    const followers = stats.followers;
                    changeFollowers(followers + 1);
                }} onContextMenu={(e) => {
                    e.preventDefault();
                    const followers = stats.followers;
                    if (followers === 0) {
                        changeFollowers(followers);
                    } else {
                        changeFollowers(followers - 1);
                    }
                }}> Followers:{stats.followers} </div>
                <div onClick={() => {
                    const following = stats.following;
                    changeFollowing(following + 1);
                }} onContextMenu={(e) => {
                    e.preventDefault();
                    const following = stats.following;
                    if (following === 0) {
                        changeFollowing(following);
                    } else {
                        changeFollowing(following - 1);
                    }
                }}> Following: {stats.following}

                </div>
            </div>
        </div>
    )
        ;
};

export default Stats;