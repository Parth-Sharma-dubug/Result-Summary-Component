/* eslint-disable react/prop-types */
import { createContext,useState } from "react";
export const ResultContext=createContext(null);

export const ResultProvider=(props)=>{
    const[marks,setMarks]=useState([0,0,0,0]);
    const[percentage,setPercentage]=useState(0);
    const[percentile,setPercentile]=useState(0);
    const[noofstudents,setNoofstudents]=useState(50);
    return(
        <ResultContext.Provider value={{marks,setMarks,percentage,setPercentage,percentile,setPercentile,noofstudents,setNoofstudents}}>
            {props.children}
        </ResultContext.Provider>
    )
}