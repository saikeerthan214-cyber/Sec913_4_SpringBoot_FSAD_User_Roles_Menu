import { useEffect, useRef, useState } from 'react';
import { imgurl, callApi, apibaseurl } from './lib';
import './App.css';
import ProgressBar from './components/ProgressBar.jsx';

const App = () => {
    const [isSignin, setIsSignIn] = useState(true);
    const finput = useRef();
    const [isProgress, setIsProgress] = useState(false);
    const [errorData, setErrorData] = useState({});

    const [signupData, setSignupData] = useState({
        fullname: "",
        phone: "",
        email: "",
        password: "",
        retypepassword: "",
        role: ""
    });

    const [signinData, setSigninData] = useState({
        username: "",
        password: ""
    });

    useEffect(()=>{
        setTimeout(() => {finput.current?.focus();}, 0);
    }, [isSignin]);

    function switchWindow(){
        setIsSignIn(prev => !prev);
        setErrorData({});
        setSigninData({ username: "", password: "" });
        setSignupData({
            fullname: "",
            phone: "",
            email: "",
            password: "",
            retypepassword: "",
            role: ""
        });
    }

    function handleSigninInput(e){
        const {name, value} = e.target;
        setSigninData({...signinData, [name]: value});
    }

    function handleSignupInput(e){
        const {name, value} = e.target;
        setSignupData({...signupData, [name]: value});
    }

    function validateSignup(){
        let errors = {};
        if(signupData.fullname === "") errors.fullname = true;
        if(signupData.phone === "") errors.phone = true;
        if(signupData.email === "") errors.email = true;
        if(signupData.role === "") errors.role = true;   // role validation
        if(signupData.password === "") errors.password = true;
        if(signupData.retypepassword === "" || signupData.password !== signupData.retypepassword) errors.retypepassword = true;
        setErrorData(errors);
        return Object.keys(errors).length > 0;
    }

    function validateSignin(){
        let errors = {};
        if(signinData.username === "") errors.username = true;
        if(signinData.password === "") errors.password = true;
        setErrorData(errors);
        return Object.keys(errors).length > 0;
    }

    function signin(){
        if(validateSignin()) return;
        setIsProgress(true);
        callApi("POST", apibaseurl + "/authservice/signin", signinData, null, signinResponseHandler);
    }

    function signup(){
        if(validateSignup()) return;
        setIsProgress(true);
        // Convert role string to int and strip retypepassword before sending to Spring
        const roleMap = { user: 1, admin: 2 };
        const payload = {
            fullname: signupData.fullname,
            phone: signupData.phone,
            email: signupData.email,
            password: signupData.password,
            role: roleMap[signupData.role] ?? 1
        };
        callApi("POST", apibaseurl + "/authservice/signup", payload, null, signupResponseHandler);
    }

    function signinResponseHandler(res){
        if(res.code != 200) alert(res.message);
        else{
            localStorage.setItem("token", res.jwt);     
            window.location.replace("/home");
        }  
        setIsProgress(false);
    }

    function signupResponseHandler(res){
        alert(res.message);
        setIsProgress(false);
        setSignupData({
            fullname: "",
            phone: "",
            email: "",
            password: "",
            retypepassword: "",
            role: ""
        });
        finput.current?.focus();
    }

    return (
        <div className='app'>
            <div className='container' key={isSignin ? "signin" : "signup"}>
                <div className='container-header'>
                    <label>{isSignin ? "Login": "Create Account"}</label>
                    <img src={imgurl + "logo.png"} alt='' />
                </div>

                <div className='container-content'>
                    {isSignin? 
                        <>
                        <label>Username*</label>
                        <div className='input-group'>
                            <img src={imgurl + "user.png"} />
                            <input type='text' ref={finput} className={errorData.username ? 'error' : ''} name="username" value={signinData.username} onChange={handleSigninInput} />
                        </div>

                        <label>Password*</label>
                        <div className='input-group'>
                            <img src={imgurl + "padlock.png"} />
                            <input type='password' className={errorData.password ? 'error' : ''} name='password' value={signinData.password} onChange={handleSigninInput} />
                        </div>

                        <button onClick={signin}>Let's start</button>
                        <label onClick={switchWindow}>Don't have an account? <span>Sign up</span></label>
                        </>
                    :
                        <>
                        <label>Full Name*</label>
                        <div className='input-group'>
                            <img src={imgurl + "user.png"} />
                            <input type='text' ref={finput} className={errorData.fullname ? 'error' : ''} name='fullname' value={signupData.fullname} onChange={handleSignupInput} />
                        </div>

                        <label>Mobile Number*</label>
                        <div className='input-group'>
                            <img src={imgurl + "phone.png"} />
                            <input type='text' className={errorData.phone ? 'error' : ''} name='phone' value={signupData.phone} onChange={handleSignupInput} />
                        </div>

                        <label>Email Address*</label>
                        <div className='input-group'>
                            <img src={imgurl + "email.png"} />
                            <input type='text' className={errorData.email ? 'error' : ''} name='email' value={signupData.email} onChange={handleSignupInput} />
                        </div>

                        {/* ✅ ROLE BETWEEN EMAIL & PASSWORD */}
                        <label>Role*</label>
                        <div className='input-group'>
                            <img src={imgurl + "user.png"} />
                            <select
                                name="role"
                                value={signupData.role}
                                onChange={handleSignupInput}
                                className={errorData.role ? 'error' : ''}
                            >
                                <option value="">Select role</option>
                                <option value="user">User</option>
                                <option value="admin">Admin</option>
                            </select>
                        </div>

                        <label>Password*</label>
                        <div className='input-group'>
                            <img src={imgurl + "padlock.png"} />
                            <input type='password' className={errorData.password ? 'error' : ''} name='password' value={signupData.password} onChange={handleSignupInput} />
                        </div>

                        <label>Re-type Password*</label>
                        <div className='input-group'>
                            <img src={imgurl + "padlock.png"} />
                            <input type='password' className={errorData.retypepassword ? 'error' : ''} name='retypepassword' value={signupData.retypepassword} onChange={handleSignupInput} />
                        </div>

                        <button onClick={signup}>Register</button>
                        <label onClick={switchWindow}>Already have an account? <span>Sign in</span></label>
                        </>
                    }
                </div>

                <div className='container-footer'>Copyright sec_9_2500031479 @ 2026. All rights reserved.</div>
            </div>

            <ProgressBar isProgress={isProgress}/>
        </div>
    );
}

export default App;