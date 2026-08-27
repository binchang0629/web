import React, { useState } from "react";

export default function CheckBox() {
    const [inChecked, setIsChecked] = useState(false);
    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setIsChecked(e.target.checked);
    }
    return(
        <form>
            <input type="checkbox" checked={inChecked} onChange={handleCheckboxChange} id="ch"/>
            <label htmlFor="ch">아이템1 : {inChecked ? '선택됨':'미선택'}</label>
        </form>
    )
}