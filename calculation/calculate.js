/*
* File: calculate.js
* Author: Cipola Ákos
* Copyright: 2026, Cipola Ákos
* Group: Szoft II-N
* Date: 2026-03-20
* Github: https://github.com/Ak0s445/
* Licenc: MIT
*/

function calcVolume(radius, height){    
    const volume = Math.PI * Math.pow(radius, 2) * height;
    return volume;
}

export { calcVolume }