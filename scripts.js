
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
//VIEWBOX OF SVG 1000x300
const amountCurves = 5;
// meaning there will be 5 left and 5 on the right // ALSO: 20 in total because
// the borders are drawn as well.

const maxAmplitude = 250;
const length = 2000;

//Coloring Variables
const leftInnerColor = "#a373c3";

// Create Object 
//Attribute: x slightly vary!: 
// every new curve shifted a little bit +x -> y should alternate via amplitude var

let innerCurves = [];
//####### INNER SIN CURVE
class sinCurve{
    constructor (x, y, amp, color){
        this.x = x;
        this.y = y;
        this.amp = amp;
        this.color = color;
    }
}

//all appending them into the array 

//then drawing them all
//innerCurves.forEach()
/*for (let i = 0; i < amountOfParticles; i++){
    //create particles with random values 
    
    const xLocationRandom = (Math.random() * currentHeadingX) + (rect.left);
    const yLocationRandom = (Math.random() * currentHeadingY) + (rect.top)
    const xSpeedRandom = (Math.random() -0.5)* maxSpeedParticle;
    const ySpeedRandom = (Math.random() -0.5)* maxSpeedParticle;
    particles.push(new Particle(xLocationRandom, yLocationRandom, 10, 10, xSpeedRandom, ySpeedRandom));
    
}
 */ 