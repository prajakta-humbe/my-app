/*import React from 'react'
import user from '../images/user.png';
const ContactCard = (props) => {
    const {name,email}=props.contact;
    return (
        <div className='item'>
            <img ui avatar image src={user} alt='user'/>
                <div className='content'>
                    <div className='header'>{name}</div>
                    <div>{email}</div>
                </div>
            </div>

    );
}
export default ContactCard;*/
import React from "react";
import user from "../images/user.png";

const ContactCard = (props) => {
  const { id, name, email } = props.contact;
  return (
    <div className="item">
      <img className="ui avatar image" src={user} alt="user" />
      <div className="content">
        <div className="header">{name}</div>
        <div>{email}</div>
      </div>
     
    </div>
  );
};

export default ContactCard;