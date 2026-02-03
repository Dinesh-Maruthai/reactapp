import React,{ useState } from 'react'
import style from './RegistrationForm.module.css'

export default function RegistrationForm() {

  const[formData,setFormData] = useState( {
    name : "",
    age : "",
    terms : "",

  } )

  return (
    <div>
      <form className={style.form} action="">

      <input type="text" /> <br />
      <input type="text" /> <br />
      <input type="text" /> <br />
      <input type="text" /> <br /> <input type="text" />

      </form>
    </div>
  )
}
