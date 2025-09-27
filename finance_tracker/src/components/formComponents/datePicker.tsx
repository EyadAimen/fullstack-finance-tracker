"use client";

import { useState } from "react";

type props = {
  value: string; 
  onChange: Function;
};

function DatePicker({ value, onChange }: props) {

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      onChange(e.target.value);
  };

  return (
    <div style={styles.container}>
      <label className="text">Date</label>
      <br />
      <input
        type="date"
        defaultValue={value}
        value={value}
        onChange={handleChange}
        style={styles.input}
      />
    </div>
  );
}


const styles = {
  container: {
    
    gap: "0.5rem",
  },
  
  input: {
    padding: "0.5rem",
    border: "none",
    borderRadius: "6px",
    fontSize: "1rem",
    outline: "none"
  },
};


export default DatePicker;