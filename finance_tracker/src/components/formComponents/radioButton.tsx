import React from "react";

type Props = {
  value: number;
  setValue: (val: number) => void;
};


function RadioButton({ value, setValue }: Props) {
    return (
        <div style={styles.wrapper}>
      <span style={styles.label}>Income</span>
      <div style={styles.container}>
        {/* Sliding highlight */}
        <div
          style={{
              ...styles.highlight,
              transform: `translateX(${value === 0 ? "0%" : "100%"})`,
            }}
            />
        {/* Options */}
        <div
          style={{
              ...styles.option,
              ...(value === 0 ? styles.labelSelected : styles.labelUnselected),
            }}
            onClick={() => setValue(0)}
            >
          No
        </div>
        <div
          style={{
              ...styles.option,
              ...(value === 1 ? styles.labelSelected : styles.labelUnselected),
            }}
            onClick={() => setValue(1)}
            >
          Yes
        </div>
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    display: "flex",
    flexDirection: "column" as const,
    gap: "6px",
    width: "120px",
  },
  label: {
    fintSize: "1rem",
    color: "#082342",
  },
  container: {
    display: "flex",
    position: "relative" as const,
    width: "120px",
    backgroundColor: "#ffffff",
    borderRadius: "8px",
    overflow: "hidden",
    cursor: "pointer",
    userSelect: "none" as const,
  },
  option: {
    flex: 1,
    textAlign: "center" as const,
    padding: "8px 0",
    zIndex: 2,
    transition: "color 0.2s ease",
  },
  highlight: {
    position: "absolute" as const,
    top: 0,
    bottom: 0,
    width: "50%",
    backgroundColor: "#22c55e",
    borderRadius: "6px",
    transition: "transform 0.3s ease",
    zIndex: 1,
  },
  labelSelected: {
    color: "#fff",
  },
  labelUnselected: {
    color: "#000",
  },
};
export default RadioButton;
