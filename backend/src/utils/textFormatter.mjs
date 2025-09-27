const formatForMySQL = (text) => {
    return text
        .replace(/\\/g, '\\\\')   // Escape backslashes
        .replace(/'/g, "\\'")     // Escape single quotes
        .replace(/"/g, '\\"')     // Escape double quotes
        .replace(/\n/g, '\\n')    // Escape newlines
        .replace(/\r/g, '\\r');   // Remove extra whitespace
}

export default formatForMySQL;