
svgNS = "http://www.w3.org/2000/svg";

/* outer svg */
svg = document.getElementById("svg-sin");
/* path element */
wave1 = document.getElementById("wave1-outline");



document.addEventListener("DOMContentLoaded", () => {
    const jsWave = document.createElementNS(svgNS, "path");
    jsWave.setAttribute("d", `M 0,150 
    q 50 300 100 0 t 150 0 200 0 250 0`);/*
    q 5 20 10 0 t 10 0 10 0 10 0 10 0 
    q 5 40 10 0 t 10 0 10 0 10 0 10 0 
    q 5 -20 10 0 t 10 0 10 0 10 0 10 0 10`);
    */
    jsWave.setAttribute("stroke", "#0000FF");
    jsWave.setAttribute("stroke-width", "5");
    jsWave.setAttribute("fill", "none");
   // jsWave.setAttribute("stroke-dasharray", "4 4");


   // getting the svg into the html document!
    document.querySelector("svg").appendChild(jsWave);
});


/* SINUS CURVES */
//VIEWBOX OF SVG 1000x300
//svg
const length = 2000;
const height = 300;
//maxAmplitude in % of height!
const maxAmplitude = 100;
const amountAmplitudes = 10;
//Offset of X value between each Curve
const curveOffset = 50;
//amount of curves -> *4 because corresponds to each "side" and needs borders as well
const amountCurves = 5;
//y beginning -> can archieve offset on Y-Axis
const yOffset= 0;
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

// ######### Instancing leftInnerCurves #########
//SOMEHOW MAKES NO SENSE?? BECAUSE I JUST NEED THE STARTING POINTS AND LET THE GAP 
//AND ALL BE CALCULATED BY ANOTHER FUNCTION I GUESS
for (let i = 0; i < amountCurves; i++) {
//Calculating all curves
//X
    //gap between amplitudes
    let gap = length/amountAmplitudes;
    //offset
    let x = gap + (i * curveOffset);
//Y
    let y = yOffset;
//Amplitude
    let amp = height * (maxAmplitude/100);
//Color
    //just use const declared outside
    let color = leftInnerColor;
//pushing them into innerCurves[i] in the end    
    innerCurves.push(new sinCurve(x, y, amp, color)); 
}


// STRING CONSTRUCTOR FOR DRAWING FUNCTION
let innerCurveStrings = [];


for (let i=0; i < innerCurves.length; i++){
    createPathString(innerCurves[i], i);
}


//TODO: removing color and making own function for it
//TODO: Come up with algorithm to calc the points for sin waves in svg
function createPathString(curve, index){
    let i = 0;
    
    let stringX = curve.x;
    let stringY = curve.y;
    let stringAmp = curve.amp;
    let stringColor = curve.color;



    //NON FUNCTIONAL!!! BUT THIS IS HOW TO CONCAT THE STRINGS
    let stringJoined = `${stringX} ${stringY} ${stringAmp} ${stringColor}`;
    console.log(stringJoined);

    i = i++;
}









/*for (let i = 0; i < amountOfParticles; i++){
    //create particles with random values 
    
    const xLocationRandom = (Math.random() * currentHeadingX) + (rect.left);
    const yLocationRandom = (Math.random() * currentHeadingY) + (rect.top)
    const xSpeedRandom = (Math.random() -0.5)* maxSpeedParticle;
    const ySpeedRandom = (Math.random() -0.5)* maxSpeedParticle;
    particles.push(new Particle(xLocationRandom, yLocationRandom, 10, 10, xSpeedRandom, ySpeedRandom));
    
}
 */ 