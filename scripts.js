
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
    jsWave.setAttribute("fill", "cyan");

    document.querySelector("svg").appendChild(jsWave);
});

/*
const svgNS = "http://www.w3.org/2000/svg";

document.addEventListener("DOMContentLoaded", () => {
    const svg = document.getElementById("svg-sin");

    const circle = document.createElementNS(svgNS, "circle");
    circle.setAttribute("cx", 50);
    circle.setAttribute("cy", 50);
    circle.setAttribute("r", 40); // changed from 400 so it fits nicely in 1000x300
    circle.setAttribute("fill", "white");
    svg.appendChild(circle);

    // And for your path:
    const jsWave = document.createElementNS(svgNS, "path");
    jsWave.setAttribute("d", "M 5,250 C 133,71 125,0 250,200");
    jsWave.setAttribute("stroke", "cyan");
    jsWave.setAttribute("fill", "none");
    jsWave.setAttribute("stroke-width", "5");
    svg.appendChild(jsWave);
});
*/