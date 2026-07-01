import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, updateDoc } from 'firebase/firestore';
import React, { useEffect, useState } from 'react'
import { db } from '../../firebase';

const CRUDAPP = () => {
  const [user,setUser]=useState([]);
     const [newUser, setNewUser] = useState({ name: "", subject:"", age: "" });
  const [editId, setEditId] = useState(null);


     const Data = async () => {
    const allRecords = await getDocs(collection(db, "student"));
    let newArray = [];
    allRecords.forEach((docSnap) => {
      let obj = { ...docSnap.data(), id: docSnap.id };
      newArray.push(obj);
    });
    setUser(newArray);
  };

  useEffect(() => {
    Data();
  }, []);

   const handleSubmit = async (e) => {
    e.preventDefault();
    console.log(newUser);

    if (editId) {
      await updateDoc(doc(db, "student", editId), newUser);
      setEditId(null);
    } else {
      await addDoc(collection(db, "student"), newUser);
    }

    setNewUser({ name: "", age: "",subject:"" });
    await Data();


    alert(`Name: ${newUser.name}, Subject:${newUser.subject}, Age:${newUser.age}`);
  };

  const handleChange = (e) => {
    let name = e.target.name;
    let value = e.target.value;
    setNewUser({ ...newUser, [name]: value });
  };

  const editData = async (id) => {
    const docRef = doc(db, "student", id);
    const singlestudent = await getDoc(docRef);
    setNewUser(singlestudent.data());
    setEditId(id);
  };

    const deleteData = async (id) => {
    await deleteDoc(doc(db, "student", id));
    await Data();
  };

  return (
   <div>
        <form onSubmit={handleSubmit} >
        <table className="table shadow table-hover mt-5 w-25 m-auto" >
          <tbody >
            <tr>
              <td>
                <label><h3>Enter Name</h3></label>
              </td>
              <td>
                <input type="text" name="name" value={newUser.name} onChange={handleChange} required className='w-100 border border-dark shadow rounded'/>
              </td>
            </tr>
            <tr>
              <td>
                <label><h3>Enter Subject</h3></label>
              </td>
              <td>
                <input type="text" name="subject" value={newUser.subject} onChange={handleChange} required className='w-100 border border-dark shadow rounded' />
              </td>
            </tr>
            <tr>
              <td>
                <label><h3>Enter Age</h3></label>
              </td>
              <td>
                <input type="number" name="age" value={newUser.age} onChange={handleChange} required className='w-100 border border-dark shadow rounded' />
              </td>
            </tr>
            <tr>
                <td></td>
              <td>
                <button type="submit" className='btn btn-primary rounded shadow'><b>Submit</b></button>
              </td>
            </tr>
          </tbody>
        </table>
      </form>

<br /><br />

 <table border={2} className='table table-striped'>
        <thead>
          <tr>
            <th><h3>SR No.</h3></th>
            <th><h3>Name</h3></th>
            <th><h3>Subject</h3></th>
            <th><h3>Age</h3></th>
            <th><h3>Action</h3></th>
          </tr>
        </thead>
        <tbody>
          {user.map((item,i) => (
            <tr key={item.id}>
                <td>{i+1}</td>
              <td>{item.name}</td>
              <td>{item.subject}</td>
              <td>{item.age}</td>
              <td>
                <button onClick={() => deleteData(item.id)}  className='border border-primary rounded shadow'>Delete</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <button onClick={() => editData(item.id)}  className='border border-primary rounded shadow'>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
        </table>
      
    </div>
  )
}

export default CRUDAPP
