import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import { auth } from '../../firebase';
import { signInWithEmailAndPassword } from 'firebase/auth';

const Signin = () => {

    const [user, setUser] = useState({
    email: "",
    password: "",
  });


  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(user);
    signInWithEmailAndPassword(auth, user.email, user.password)
      .then((res) => {
        navigate('/dashboard')
      })
       .catch((error) => {
        console.log(error.message)
      });

  };

  const handleChange = (e) => {
    let { name, value } = e.target;

    setUser({ ...user, [name]: value });
  };
  return (
    <div>
        <center><h1>Sign In</h1></center>

      <form onSubmit={handleSubmit} className="shadow p-5 mt-5 m-auto w-50">
        <input className="form-control mb-3 border border-dark shadow" type="email" name="email" value={user.email} placeholder="Enter email..." onChange={handleChange} />
        <input className="form-control mb-3 border border-dark shadow" type="password" name="password" value={user.password} placeholder="Enter password..." onChange={handleChange}  />

        <button className="btn btn-primary w-100" type="submit"> Submit</button>
      </form>
    </div>
  )
}

export default Signin
