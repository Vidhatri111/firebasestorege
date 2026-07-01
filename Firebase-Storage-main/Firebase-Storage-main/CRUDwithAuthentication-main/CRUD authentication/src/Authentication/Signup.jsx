import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom';
import { auth } from '../../firebase';
import { createUserWithEmailAndPassword } from 'firebase/auth';

const Signup = () => {
     const [user, setUser] = useState({ email: "", password: "", confpassword: "",
  });
const navigate = useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(user);

    if (user.password === user.confpassword) {
      console.log("Password Match...");

      createUserWithEmailAndPassword(auth, user.email, user.password)
        .then((res) => {
          console.log(res.user);
          console.log("User Register Successfully...")
          navigate('/signin')
        })
        .catch((error) => {
          console.log(error.message); 

        });
    } else {
      console.log("Password Not Match...");
    }
  };

   const handleChange = (e) => {
    let { name, value } = e.target;

    setUser({ ...user, [name]: value });
  };


  return (
    <div>
        <br/><br/>
     <center><h1><u>SignUp</u></h1></center>

      <form onSubmit={handleSubmit} className="shadow p-5 mt-5 m-auto w-50 rounded">
        <input className="form-control mb-3 border border-dark shadow" type="email" name="email" value={user.email} placeholder="Enter Email..." onChange={handleChange}/>

        <input className="form-control mb-3 border border-dark shadow" type="password" name="password" value={user.password} placeholder="Enter Password..." onChange={handleChange} />

        <input className="form-control mb-3 border border-dark shadow" type="password" name="confpassword" value={user.confpassword} placeholder="Re-Enter Password..." onChange={handleChange} />

        <button className="btn btn-primary w-100" type="submit"> Submit </button>
      </form>

    </div>
  )
}

export default Signup
