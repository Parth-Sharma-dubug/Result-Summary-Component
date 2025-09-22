/* eslint-disable react-refresh/only-export-components */
/* eslint-disable no-unused-vars */
import React, { useContext } from 'react'
import { ResultContext } from '../Context/Result'

function B() {
  const ResultState=useContext(ResultContext)
  return (
    <div className='Bdiv'>
      <h4>Your Result</h4>
      <div id="result"><h1>{ResultState.percentage}</h1><p>out of 100</p></div>
      <h3>{
          ResultState.percentage>=80?"Great":ResultState.percentage>=60?"Good":ResultState.percentage>=40?"Okay":"Require Improvement"
        }</h3>
      <div id="description">
        You scored higher than {ResultState.percentile}% of <br />the people who have taken <br />these tests.
      </div>
    </div>
  )
}

export default B
