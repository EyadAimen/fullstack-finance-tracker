import Link from "next/link";

type props = {
    label: string,
    placeholder: string,
    value: string,
    type: string,
    setValue: Function,
    rightLabel?: string,
}

function InputField({ label, placeholder, value, type, setValue, rightLabel }: props) {
    return (
        <div className="inputContainer">
            <label className="text">{label}</label>
            <label style={{ position:"absolute", right:"1rem" }}><Link className="link" href="/">{rightLabel}</Link></label>
            {type === "textarea" ? <textarea className="inputField"
            rows={6}
            style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
            placeholder={placeholder}
            value={value}
            onChange={(e)=> {setValue(e.target.value)}} /> :
            
            <input className="inputField"
            type={type}
            placeholder={placeholder}
            value={value}
            
            onChange={(e)=> {setValue(e.target.value)}} />
            }
        </div>
    );
}

const rightLabel = {
    position: "relative",
    right: "1"
}

export default InputField;