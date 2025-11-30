function updateClocks() {
    const now = new Date();

    // IST Time
    const istTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    document.getElementById("ist-clock").innerText = istTime.toLocaleTimeString();

    // Update selected state time if active
    if (window.selectedOffset !== null && window.selectedOffset !== undefined) {
        const targetClock = document.getElementById("target-clock");
        if (targetClock) {
            const targetTime = new Date(istTime.getTime() + (window.selectedOffset * 3600000));
            targetClock.innerText = targetTime.toLocaleTimeString();
        }
    }
}

setInterval(updateClocks, 1000);
updateClocks();

// Update clocks when DST toggled
const dstToggle = document.getElementById("dst-toggle");
if (dstToggle) {
    dstToggle.addEventListener("change", () => {
        document.getElementById("selected-state").innerHTML = `
            <h3>Hover over the map</h3>
            <p>Select a region to see the time difference.</p>
        `;
        window.selectedOffset = null;
    });
}
