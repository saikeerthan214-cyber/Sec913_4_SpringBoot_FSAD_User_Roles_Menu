import React, { useEffect, useState } from 'react';
import './Home.css';
import { apibaseurl, callApi, imgurl } from '../lib';
import ProgressBar from './ProgressBar';
import Roles from './Roles';
import UserManager from './UserManager';

const Home = () => {
    const [fullname, setFullname] = useState("");
    const [isProgress, setIsProgress] = useState(false);
    const [token, setToken] = useState("");
    const [menuList, setMenuList] = useState([]);
    const [activePage, setActivePage] = useState("Dashboard");

    useEffect(() => {
        const t = localStorage.getItem("token");
        if (!t) logout();
        else {
            setToken(t);
            setIsProgress(true);
            callApi("GET", apibaseurl + "/authservice/uinfo", null, null, loadUinfo, t);
        }
    }, []);

    function loadUinfo(res) {
        setIsProgress(false);
        if (res.code != 200) return;
        setFullname(res.fullname);
        setMenuList(res.menulist);
        if (res.menulist && res.menulist.length > 0)
            setActivePage(res.menulist[0].menu);
    }

    function logout() {
        localStorage.clear();
        window.location.replace("/");
    }

    function renderContent() {
        switch (activePage) {
            case "Roles":        return <Roles />;
            case "User Manager": return <UserManager />;
            default:
                return (
                    <div className='page-placeholder'>
                        <span>{activePage}</span>
                    </div>
                );
        }
    }

    return (
        <div className='home'>
            {/* Header */}
            <div className='home-header'>
                <img src="/logo.png" alt='logo' />
                <div className='info'>
                    <span className='info-name'>{fullname}</span>
                    <div className='logout-btn' onClick={logout} title='Logout'>
                        <img src="/shutdown.png" alt='logout' />
                    </div>
                </div>
            </div>

            {/* Workspace */}
            <div className='home-workspace'>
                {/* Sidebar */}
                <div className='home-menus'>
                    <ul>
                        {menuList.map((m) => (
                            <li
                                key={m.mid}
                                className={activePage === m.menu ? 'active' : ''}
                                onClick={() => setActivePage(m.menu)}
                            >
                                {m.icon
                                    ? <img src={imgurl + m.icon} alt='' onError={(e) => e.target.style.display = 'none'} />
                                    : <span className='menu-icon-placeholder' />
                                }
                                <span className='menu-label'>{m.menu}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Content */}
                <div className='home-content'>
                    <div className='content-header'>
                        <span>Content</span>
                    </div>
                    <div className='content-body'>
                        {renderContent()}
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className='home-footer'>Copyright @ 2026. All rights reserved.</div>

            <ProgressBar isProgress={isProgress} />
        </div>
    );
}

export default Home;
