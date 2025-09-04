import React from 'react'
import '../css/style.css'
import 'bootstrap/dist/css/bootstrap.min.css';



function Child(props) {
  return (
    <div>
        <center>
      <h1>Hi iam {props.name}. iam your {props.course} developer</h1>
      </center>
     
    </div>
  )
}

export default Child
