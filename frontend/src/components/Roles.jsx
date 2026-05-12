import React, { useEffect, useState } from 'react';
import './Roles.css';
import { apibaseurl, callApi } from '../lib';
import ProgressBar from './ProgressBar';

const Roles = () => {
    const [token]                     = useState(localStorage.getItem("token"));
    const [isProgress, setIsProgress] = useState(false);

    // Section 1
    const [roleName,  setRoleName]  = useState("");
    const [roleList,  setRoleList]  = useState([]);

    // Section 2
    const [menuName,  setMenuName]  = useState("");
    const [menuList,  setMenuList]  = useState([]);

    // Section 3
    const [selRole,   setSelRole]   = useState("");
    const [checked,   setChecked]   = useState([]);   // array of Number mids

    useEffect(() => {
        setIsProgress(true);
        callApi("GET", apibaseurl + "/roles/all",   null, null, (r) => { if (r.code===200) setRoleList(r.data); }, token);
        callApi("GET", apibaseurl + "/roles/menus", null, null, (r) => { if (r.code===200) { setMenuList(r.data); setIsProgress(false); } }, token);
    }, []);

    useEffect(() => {
        if (!selRole) { setChecked([]); return; }
        callApi("GET", apibaseurl + "/roles/mapping/" + selRole, null, null, (r) => {
            if (r.code === 200) setChecked(r.data.map(Number));   // ensure all are Number
        }, token);
    }, [selRole]);

    function addRole() {
        if (!roleName.trim()) return;
        setIsProgress(true);
        callApi("POST", apibaseurl + "/roles/add", { rolename: roleName.trim() }, null, (r) => {
            setIsProgress(false);
            if (r.code === 200) { setRoleList(r.data); setRoleName(""); }
            else alert(r.message);
        }, token);
    }

    function addMenu() {
        if (!menuName.trim()) return;
        setIsProgress(true);
        callApi("POST", apibaseurl + "/roles/menus/add", { menu: menuName.trim() }, null, (r) => {
            setIsProgress(false);
            if (r.code === 200) { setMenuList(r.data); setMenuName(""); }
            else alert(r.message);
        }, token);
    }

    function toggleMid(mid) {
        const n = Number(mid);
        setChecked(prev => prev.includes(n) ? prev.filter(x => x !== n) : [...prev, n]);
    }

    function saveMapping() {
        if (!selRole) { alert("Please select a role"); return; }
        setIsProgress(true);
        callApi("POST", apibaseurl + "/roles/mapping/save",
            { role: Number(selRole), mids: checked }, null,
            (r) => { setIsProgress(false); alert(r.message); },
            token
        );
    }

    return (
        <div className='rp-page'>

            {/* ── Roles ── */}
            <div className='rp-panel'>
                <div className='rp-panel-head'>
                    <div className='rp-head-dot dot-green'></div>
                    <span>Roles</span>
                </div>
                <div className='rp-input-row'>
                    <span className='rp-field-label'>Role Name</span>
                    <input
                        type='text'
                        placeholder='Type and press Enter…'
                        value={roleName}
                        onChange={e => setRoleName(e.target.value)}
                        onKeyDown={e => e.key==='Enter' && addRole()}
                    />
                    <button className='rp-add-btn green' onClick={addRole}>+ Add Role</button>
                </div>
                <div className='rp-tags'>
                    {roleList.map(r => <span key={r.role} className='rp-tag green-tag'>{r.rolename}</span>)}
                </div>
            </div>

            {/* ── Menu ── */}
            <div className='rp-panel'>
                <div className='rp-panel-head'>
                    <div className='rp-head-dot dot-orange'></div>
                    <span>Menu Items</span>
                </div>
                <div className='rp-input-row'>
                    <span className='rp-field-label'>Menu Name</span>
                    <input
                        type='text'
                        placeholder='Type and press Enter…'
                        value={menuName}
                        onChange={e => setMenuName(e.target.value)}
                        onKeyDown={e => e.key==='Enter' && addMenu()}
                    />
                    <button className='rp-add-btn orange' onClick={addMenu}>+ Add Menu</button>
                </div>
                <div className='rp-tags'>
                    {menuList.map(m => <span key={m.mid} className='rp-tag orange-tag'>{m.menu}</span>)}
                </div>
            </div>

            {/* ── Map Menu with Roles ── */}
            <div className='rp-panel'>
                <div className='rp-panel-head'>
                    <div className='rp-head-dot dot-blue'></div>
                    <span>Assign Menus to Role</span>
                </div>
                <div className='rp-map-layout'>
                    <div className='rp-map-left'>
                        <select value={selRole} onChange={e => setSelRole(e.target.value)}>
                            <option value=''>— Select Role —</option>
                            {roleList.map(r => <option key={r.role} value={r.role}>{r.rolename}</option>)}
                        </select>
                        {selRole && (
                            <button className='rp-add-btn blue rp-save' onClick={saveMapping}>Save</button>
                        )}
                    </div>
                    <div className='rp-map-right'>
                        {menuList.map(m => (
                            <label key={m.mid} className='rp-chk-row'>
                                <input
                                    type='checkbox'
                                    checked={checked.includes(Number(m.mid))}
                                    onChange={() => toggleMid(m.mid)}
                                />
                                <span>{m.menu}</span>
                            </label>
                        ))}
                    </div>
                </div>
            </div>

            <ProgressBar isProgress={isProgress} />
        </div>
    );
};

export default Roles;
