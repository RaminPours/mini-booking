function pad(n) {
    return String(n).padStart(2, "0");
  }
  
  export function generateSlots({ startHour = 9, endHour = 17, stepMinutes = 30 }) {
    const slots = [];
    for (let h = startHour; h < endHour; h++) {
      for (let m = 0; m < 60; m += stepMinutes) {
        slots.push(`${pad(h)}:${pad(m)}`);
      }
    }
    return slots;
  }
  