import React, { useState } from "react";

export default function CheckBox() {
    const [checkState,setCheckState] = useState({
        agree1:false,
        agree2:false,
        agree3:false,
    })
    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setCheckState((checkState)=>({
        ...checkState,
        [e.target.name] : e.target.checked
      }))
    }
    return(
        <form>
            <input type="checkbox" checked={checkState.agree1} onChange={handleCheckboxChange} id="agree1" name="agree1"/>
            <label htmlFor="ch">동의1 : {checkState.agree1 ? '선택됨' : '미선택'}</label>
            <hr/>
            <input type="checkbox" checked={checkState.agree1} onChange={handleCheckboxChange} id="agree1" name="agree1"/>
            <label htmlFor="ch">동의2 : {checkState.agree1 ? '선택됨' : '미선택'}</label>
            <hr/>
            <input type="checkbox" checked={checkState.agree1} onChange={handleCheckboxChange} id="agree1" name="agree1"/>
            <label htmlFor="ch">동의3 : {checkState.agree1 ? '선택됨' : '미선택'}</label>
        </form>
    )
}