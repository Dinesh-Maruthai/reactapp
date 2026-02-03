import React from 'react'

export default function (props) {
  return (
    <div>
      <h1>UserName : {props.name}</h1>
      <h3>{ props.isOnline ? "online" : "offline" }</h3>
    </div>
  )
}
