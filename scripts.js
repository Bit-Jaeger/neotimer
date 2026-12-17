
svgNS = "http://www.w3.org/2000/svg";

/* outer svg */
svg = document.getElementById("svg-sin");
/* path element */
wave1 = document.getElementById("wave1-outline");


/*
jsWave = document.createElementNS(svgNS,"path");

jsWave.setAttribute("d", "M 5,250 C 133,71 125,0 250,200");*/


document.addEventListener("DOMContentLoaded", () => {
    const jsWave = document.createElementNS(svgNS, "path");
    jsWave.setAttribute("d", "M 10,250 C 125,50 125,0 250 200");
    jsWave.setAttribute("stroke", "#0000FF");
    jsWave.setAttribute("stroke-width", "5");
    jsWave.setAttribute("fill", "none");

    document.querySelector("svg").appendChild(jsWave);
});


/* SINUS CURVES */

// Create Object
// Limit Amount via variable
//Attribute: x slightly vary!:
// every new curve shifted a little bit + -> y should alternate via amplitude var
//I need to name them all and append - is this possible?

// meaning there will be 5 left and 5 on the right
const amountCurves = 5;