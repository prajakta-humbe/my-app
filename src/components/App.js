import React,{useState,useEffect} from 'react';
import './App.css';
import Header from './Header';
import AddContact from './AddContact';
import ContactList from './ContactList';
import {v4 as uuidv4} from 'uuid';
function App() {
  
  //Static Data 
  /*const contacts=[
    {
      id:1,
      name:"Prajakta Humbe",
      email:"praju@gmail.com"
    },
    {
      id:2,
      name:"Ajay Humbe",
      email:"ajay@gmail.com"
    }
  ]*/
 //useState React Hook
 const LOCAL_STORAGE_KEY="contacts";
 const [contacts,setContacts]=useState([]);
 

//This would console the contact object,which would get it from addContact.js
 const addContactHandler=(contact)=>{
  console.log(contact);
  setContacts([...contacts,{id:uuidv4(),...contact}]);
 }
 //on refreshing the page, the data is not  persisted (contacts are not visible)
 //1st useEffect: Save contacts to localStorage every time contacts state changes
 useEffect(() => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(contacts));
}, [contacts]);

//1st useEffect: Load contacts from localStorage when component mounts
useEffect(() => { 
  console.log(localStorage.getItem(LOCAL_STORAGE_KEY))
  const retriveContacts = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY)); 
  if (retriveContacts) setContacts(retriveContacts); 
}, []);

 //2nd useEffect: Save contacts to localStorage every time contacts state changes
 useEffect(() => {
  localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(contacts));
}, [contacts]);


  return (
    <div className='ui container center'>
     <Header/>      
     <AddContact addContactHandler={addContactHandler}/>
     <ContactList contacts={contacts}/>
    </div>
  );
}

export default App;
