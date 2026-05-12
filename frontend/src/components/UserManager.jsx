import React, { useEffect, useState } from 'react';
import './UserManager.css';
import { apibaseurl, callApi } from '../lib';
import ProgressBar from './ProgressBar';

const UserManager = () => {
    const [token]                     = useState(localStorage.getItem("token"));
    const [users,       setUsers]     = useState([]);
    const [isProgress,  setIsProgress]= useState(false);
    const [search,      setSearch]    = useState("");

    useEffect(() => {
        setIsProgress(true);
        callApi("GET", apibaseurl + "/authservice/listusers", null, null, (res) => {
            setIsProgress(false);
            if (res.code === 200) setUsers(res.data);
            else alert(res.message);
        }, token);
    }, []);

    const filtered = users.filter(u =>
        u.fullname?.toLowerCase().includes(search.toLowerCase()) ||
        u.email?.toLowerCase().includes(search.toLowerCase())
    );

    const roleLabel = (r) => {
        const map = { 1: "User", 2: "Manager", 3: "Admin" };
        return map[r] || `Role ${r}`;
    };

    const statusBadge = (s) => (
        <span className={`um-badge ${s === 1 ? 'active' : 'inactive'}`}>
            {s === 1 ? "Active" : "Inactive"}
        </span>
    );

    return (
        <div className='um-page'>
            <div className='um-toolbar'>
                <span className='um-title'>User Manager</span>
                <input
                    className='um-search'
                    type='text'
                    placeholder='🔍  Search by name or email…'
                    value={search}
                    onChange={e => setSearch(e.target.value)}
                />
                <span className='um-count'>{filtered.length} user{filtered.length !== 1 ? 's' : ''}</span>
            </div>

            <div className='um-table-wrap'>
                <table className='um-table'>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Full Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.length === 0 ? (
                            <tr><td colSpan={5} className='um-empty'>No users found</td></tr>
                        ) : (
                            filtered.map((u, i) => (
                                <tr key={u.id}>
                                    <td className='um-num'>{i + 1}</td>
                                    <td className='um-name'>
                                        <div className='um-avatar'>{u.fullname?.charAt(0).toUpperCase()}</div>
                                        {u.fullname}
                                    </td>
                                    <td className='um-email'>{u.email}</td>
                                    <td><span className='um-role'>{roleLabel(u.role)}</span></td>
                                    <td>{statusBadge(u.status)}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>

            <ProgressBar isProgress={isProgress} />
        </div>
    );
};

export default UserManager;
