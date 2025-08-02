// utils/formatTime.js
export const formatTime = (milliseconds) => {
  const hours = String(Math.floor(milliseconds / 3600000)).padStart(2, "0");
  const minutes = String(Math.floor((milliseconds % 3600000) / 60000)).padStart(2, "0");
  const seconds = String(Math.floor((milliseconds % 60000) / 1000)).padStart(2, "0");
  const centiseconds = String(Math.floor((milliseconds % 1000) / 10)).padStart(2, "0");

  return `${hours}:${minutes}:${seconds}.${centiseconds}`;
};
