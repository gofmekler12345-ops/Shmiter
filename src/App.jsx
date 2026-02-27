import './App.css'
import Body from "./components/Body.jsx";
import Navigation from "./components/Navigation.jsx";
import {useState} from "react";
import {ShmitterContext} from "./utils/context.js";

function App() {
    const [user, setUser] = useState({avatar:'https://gravatar.com/avatar/000?d=monsterid',name:'Monster'});

    const [stats, setStats] = useState({followers:10, following:10});

     const changeAvatar = url => setUser({...user, avatar:url||user.avatar});

     const changeName = (name) => setUser({...user, name: name||user.name});

     const changeFollowers = (followers) => setStats({...stats, followers: followers})

    const changeFollowing = (following) => setStats({...stats, following: following})


    return (
      <div className={'app'}>
          <ShmitterContext value={{
              user,stats,changeAvatar,changeName,changeFollowers,changeFollowing
          }}>
          <Navigation />
          <Body/>
          </ShmitterContext>
      </div>
  )
}

export default App
