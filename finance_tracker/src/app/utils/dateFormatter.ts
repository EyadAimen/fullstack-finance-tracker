const formatDateString = (dateString: string): string  => {
  const date = new Date(dateString);

  
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun",
                  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const day = date.getUTCDate(); 
  const month = months[date.getUTCMonth()];
  const year = date.getUTCFullYear();

  return `${day}-${month}-${year}`;
}


const convertDateToMysqlFormat = (dateString: string): string => {
  const date = new Date(dateString);

  const year = date.getUTCFullYear();
  const month = String(date.getUTCMonth() + 1).padStart(2, "0");
  const day = String(date.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};


function getMonthName(monthNumber: number): string {
  const months: string[] = [
    "January", "February", "March", "April", "May", "June", 
    "July", "August", "September", "October", "November", "December"
  ];

  // Adjust for 0-based index if the input is 1-12
  const monthIndex: number = monthNumber - 1;

  if (monthIndex >= 0 && monthIndex < months.length) {
    return months[monthIndex];
  } else {
    return "Invalid month number";
  }
}


export {formatDateString, convertDateToMysqlFormat, getMonthName};
