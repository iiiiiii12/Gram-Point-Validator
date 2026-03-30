// Simple script to scan for zeros in the critical line
// Formula is a basic sin-log approximation for testing

function switchView() {
    document.getElementById("intro-screen").style.display = "none";
    document.getElementById("main-app").style.display = "block";
}

// Hardy-Z mock function
function getZValue(t) {
    if (t <= 0) return 0;
    // Basic oscillation model - sin(t * ln(t))
    return Math.sin(t * Math.log(t));
}

function startAnalysis() {
    const tStart = parseFloat(document.getElementById("t-min").value);
    const tEnd = parseFloat(document.getElementById("t-max").value);
    const logBox = document.getElementById("terminal-log");

    // Validation
    if (isNaN(tStart) || isNaN(tEnd)) {
        alert("Enter valid numbers please.");
        return;
    }

    let increment = 0.1; 
    let report = "Starting Scan...\n--------------------\n";
    let count = 0;

    for (let t = tStart; t <= tEnd; t += increment) {
        let current = getZValue(t);
        let next = getZValue(t + increment);

        // Check for sign flip (Zero Crossing)
        if (Math.sign(current) !== Math.sign(next)) {
            let midPoint = t + (increment / 2);
            
            report += `FOUND: Zero near t=${midPoint.toFixed(4)}\n`;
            report += `Z1: ${current.toFixed(4)} | Z2: ${next.toFixed(4)}\n\n`;
            count++;
        }
    }

    if (count === 0) {
        report += "No zeros found in this range. Try increasing the interval.";
    } else {
        report += `Scan finished. Found ${count} potential crossings.`;
    }

    logBox.innerText = report;
}
