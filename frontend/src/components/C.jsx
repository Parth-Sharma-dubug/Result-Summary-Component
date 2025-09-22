/* eslint-disable react-refresh/only-export-components */
/* eslint-disable no-unused-vars */
import React, { useContext } from 'react'
import {Link} from 'react-router-dom'
import memory from '../assets/icon-memory.svg'
import verbal from '../assets/icon-verbal.svg'
import visual from '../assets/icon-visual.svg'
import reaction from '../assets/icon-reaction.svg'
import { ResultContext } from '../Context/Result'

function C() {
    const ResultState=useContext(ResultContext)

  return (
    <div className='Cdiv'>
      <h4>Summary</h4>
      <div style={{backgroundColor:"#eccb97",marginTop:"10%",marginRight:"30px",borderRadius:"10px"}}>
        <div><img src={memory} alt="img" />
        <h5 >Math</h5>
        <span>{ResultState.marks[0]}/100</span>
        </div>
      </div>
      <div style={{backgroundColor:"#eca397",marginTop:"10%",marginRight:"30px",borderRadius:"10px"}}>
        <div><img src={reaction} alt="img" />
        <h5>Physics</h5>
        <span>{ResultState.marks[1]}/100</span>
        </div>
      </div>
      <div style={{backgroundColor:"#b0ec97",marginTop:"10%",marginRight:"30px",borderRadius:"10px"}}>
        <div><img src={verbal} alt="img" />
        <h5>Chemistry</h5>
        <span>{ResultState.marks[2]}/100</span>
        </div>
      </div>
      <div style={{backgroundColor:"#97b6ec",marginTop:"10%",marginRight:"30px",borderRadius:"10px"}}>
        <div><img src={visual} alt="img" />
        <h5>English</h5>
        <span>{ResultState.marks[3]}/100</span>
        </div>
      </div>
      <Link to='/'><button>Continue</button></Link>
    </div>
  )
}

export default C
