import React from 'react'

export default function ContactForm() {
  return (
    <div>
      <form action="">
        <label htmlFor="">
          Username:
          <input type="text" name="username" id="username" placeholder='username' />
        </label>
        <label htmlFor="">
          Password:
          <input type="text" name="password" id="password" />
        </label>
      </form>
    </div>
  )
}
