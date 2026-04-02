import React, { useState } from 'react';
import './Login.css'
import { Link, useNavigate } from "react-router-dom";
import { auth } from "./Firebase";

function Login() {

const navigate = useNavigate();

const [email, setEmail] = useState('');
const [password, setPassword] = useState('');

const signIn = e => {
e.preventDefault();

auth
.signInWithEmailAndPassword(email, password)
.then(auth => {
navigate('/')
})
.catch(error => alert(error.message))
}

const register = e => {
e.preventDefault();

auth
.createUserWithEmailAndPassword(email, password)
.then((auth) => {
if (auth) {
navigate('/')
}
})
.catch(error => alert(error.message))
}

return (
<div className='login'>

<div className='login container'>
<h1>Sign-in</h1>

<form>
<h5>E-mail</h5>
<input type='text' value={email} onChange={e => setEmail(e.target.value)} />

<h5>Password</h5>
<input type='password' value={password} onChange={e =>
setPassword(e.target.value)} />

<button type='submit' onClick={signIn} className='login signInButton'>
Sign In
</button>
</form>

<p>
By signing-in you agree to the AMAZON FAKE CLONE Conditions of Use & Sale.
</p>

<button onClick={register} className='login registerButton'>
        Create your Amazon Account
      </button>

      <p>
        New user? <Link to="/signup">Go to Signup page</Link>
      </p>

    </div>
  </div>
  );
}

export default Login;