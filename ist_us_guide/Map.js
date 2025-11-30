// State timezone mapping
const stateTimezones = {
    // Eastern Time
    'Connecticut': { zone: 'EST', offset: -10.5, id: 'CT', class: 'est' },
    'Delaware': { zone: 'EST', offset: -10.5, id: 'DE', class: 'est' },
    'Florida': { zone: 'EST', offset: -10.5, id: 'FL', class: 'est' },
    'Georgia': { zone: 'EST', offset: -10.5, id: 'GA', class: 'est' },
    'Indiana': { zone: 'EST', offset: -10.5, id: 'IN', class: 'est' },
    'Kentucky': { zone: 'EST', offset: -10.5, id: 'KY', class: 'est' },
    'Maine': { zone: 'EST', offset: -10.5, id: 'ME', class: 'est' },
    'Maryland': { zone: 'EST', offset: -10.5, id: 'MD', class: 'est' },
    'Massachusetts': { zone: 'EST', offset: -10.5, id: 'MA', class: 'est' },
    'Michigan': { zone: 'EST', offset: -10.5, id: 'MI', class: 'est' },
    'New Hampshire': { zone: 'EST', offset: -10.5, id: 'NH', class: 'est' },
    'New Jersey': { zone: 'EST', offset: -10.5, id: 'NJ', class: 'est' },
    'New York': { zone: 'EST', offset: -10.5, id: 'NY', class: 'est' },
    'North Carolina': { zone: 'EST', offset: -10.5, id: 'NC', class: 'est' },
    'Ohio': { zone: 'EST', offset: -10.5, id: 'OH', class: 'est' },
    'Pennsylvania': { zone: 'EST', offset: -10.5, id: 'PA', class: 'est' },
    'Rhode Island': { zone: 'EST', offset: -10.5, id: 'RI', class: 'est' },
    'South Carolina': { zone: 'EST', offset: -10.5, id: 'SC', class: 'est' },
    'Tennessee': { zone: 'EST', offset: -10.5, id: 'TN', class: 'est' },
    'Vermont': { zone: 'EST', offset: -10.5, id: 'VT', class: 'est' },
    'Virginia': { zone: 'EST', offset: -10.5, id: 'VA', class: 'est' },
    'West Virginia': { zone: 'EST', offset: -10.5, id: 'WV', class: 'est' },

    // Central Time
    'Alabama': { zone: 'CST', offset: -11.5, id: 'AL', class: 'cst' },
    'Arkansas': { zone: 'CST', offset: -11.5, id: 'AR', class: 'cst' },
    'Illinois': { zone: 'CST', offset: -11.5, id: 'IL', class: 'cst' },
    'Iowa': { zone: 'CST', offset: -11.5, id: 'IA', class: 'cst' },
    'Kansas': { zone: 'CST', offset: -11.5, id: 'KS', class: 'cst' },
    'Louisiana': { zone: 'CST', offset: -11.5, id: 'LA', class: 'cst' },
    'Minnesota': { zone: 'CST', offset: -11.5, id: 'MN', class: 'cst' },
    'Mississippi': { zone: 'CST', offset: -11.5, id: 'MS', class: 'cst' },
    'Missouri': { zone: 'CST', offset: -11.5, id: 'MO', class: 'cst' },
    'Nebraska': { zone: 'CST', offset: -11.5, id: 'NE', class: 'cst' },
    'North Dakota': { zone: 'CST', offset: -11.5, id: 'ND', class: 'cst' },
    'Oklahoma': { zone: 'CST', offset: -11.5, id: 'OK', class: 'cst' },
    'South Dakota': { zone: 'CST', offset: -11.5, id: 'SD', class: 'cst' },
    'Texas': { zone: 'CST', offset: -11.5, id: 'TX', class: 'cst' },
    'Wisconsin': { zone: 'CST', offset: -11.5, id: 'WI', class: 'cst' },

    // Mountain Time
    'Arizona': { zone: 'MST', offset: -12.5, id: 'AZ', class: 'mst' },
    'Colorado': { zone: 'MST', offset: -12.5, id: 'CO', class: 'mst' },
    'Idaho': { zone: 'MST', offset: -12.5, id: 'ID', class: 'mst' },
    'Montana': { zone: 'MST', offset: -12.5, id: 'MT', class: 'mst' },
    'New Mexico': { zone: 'MST', offset: -12.5, id: 'NM', class: 'mst' },
    'Utah': { zone: 'MST', offset: -12.5, id: 'UT', class: 'mst' },
    'Wyoming': { zone: 'MST', offset: -12.5, id: 'WY', class: 'mst' },

    // Pacific Time
    'California': { zone: 'PST', offset: -13.5, id: 'CA', class: 'pst' },
    'Nevada': { zone: 'PST', offset: -13.5, id: 'NV', class: 'pst' },
    'Oregon': { zone: 'PST', offset: -13.5, id: 'OR', class: 'pst' },
    'Washington': { zone: 'PST', offset: -13.5, id: 'WA', class: 'pst' },

    // Alaska & Hawaii
    'Alaska': { zone: 'AKST', offset: -14.5, id: 'AK', class: 'akst' },
    'Hawaii': { zone: 'HST', offset: -15.5, id: 'HI', class: 'hst' }
};

// Load and render the US map
async function renderMap() {
    const svg = d3.select("#us-map");
    const width = 960;
    const height = 600;

    svg.attr("viewBox", `0 0 ${width} ${height}`)
        .attr("preserveAspectRatio", "xMidYMid meet");

    // Load US states TopoJSON
    const us = await d3.json("https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json");

    // Create projection
    const projection = d3.geoAlbersUsa()
        .scale(1280)
        .translate([width / 2, height / 2]);

    const path = d3.geoPath().projection(projection);

    // Draw states
    svg.append("g")
        .selectAll("path")
        .data(topojson.feature(us, us.objects.states).features)
        .join("path")
        .attr("d", path)
        .attr("class", d => {
            const stateName = d.properties.name;
            const tz = stateTimezones[stateName];
            return tz ? tz.class : '';
        })
        .attr("data-name", d => d.properties.name)
        .attr("data-id", d => {
            const tz = stateTimezones[d.properties.name];
            return tz ? tz.id : '';
        })
        .attr("data-zone", d => {
            const tz = stateTimezones[d.properties.name];
            return tz ? tz.zone : '';
        })
        .attr("data-offset", d => {
            const tz = stateTimezones[d.properties.name];
            return tz ? tz.offset : 0;
        })
        .on("mouseenter", handleStateHover)
        .on("mousemove", handleMouseMove)
        .on("mouseleave", handleMouseLeave);

    // Add state borders
    svg.append("path")
        .datum(topojson.mesh(us, us.objects.states, (a, b) => a !== b))
        .attr("fill", "none")
        .attr("stroke", "white")
        .attr("stroke-width", 1.5)
        .attr("d", path);

    // Add state labels (abbreviations)
    svg.append("g")
        .selectAll("text")
        .data(topojson.feature(us, us.objects.states).features)
        .join("text")
        .attr("class", d => {
            const stateName = d.properties.name;
            const smallStates = ['Rhode Island', 'Delaware', 'Connecticut', 'New Hampshire', 'Vermont', 'Massachusetts', 'New Jersey', 'Maryland', 'District of Columbia'];
            return smallStates.includes(stateName) ? 'state-label-small' : 'state-label';
        })
        .attr("transform", d => {
            const centroid = path.centroid(d);
            return `translate(${centroid[0]}, ${centroid[1]})`;
        })
        .text(d => {
            const tz = stateTimezones[d.properties.name];
            return tz ? tz.id : '';
        })
        .style("pointer-events", "none");
}

function handleStateHover(event, d) {
    const name = d.properties.name;
    const tz = stateTimezones[name];

    if (!tz) return;

    const isDst = document.getElementById('dst-toggle')?.checked || false;
    const noDstStates = ['AZ', 'HI'];

    let offset = tz.offset;
    let displayZone = tz.zone;

    if (isDst && !noDstStates.includes(tz.id)) {
        offset += 1;
        displayZone = tz.zone.replace('S', 'D');
    }

    window.selectedOffset = offset;

    const now = new Date();
    const istTime = new Date(now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" }));
    const targetTime = new Date(istTime.getTime() + (offset * 3600000));

    const html = `
        <h3>🇺🇸 ${name}</h3>
        <p><strong>Zone:</strong> ${displayZone}</p>
        <p><strong>Difference:</strong> IST ${offset > 0 ? '+' : ''}${offset} hrs</p>
        <div class="clock-card" style="background: #fff3e0; margin-top:10px;">
            <h3>Current Time</h3>
            <div id="target-clock" class="clock-time">${targetTime.toLocaleTimeString()}</div>
        </div>
    `;
    document.getElementById('selected-state').innerHTML = html;

    const tooltip = document.getElementById('tooltip');
    tooltip.style.display = 'block';
    tooltip.innerText = name;
}

function handleMouseMove(event) {
    const tooltip = document.getElementById('tooltip');
    tooltip.style.left = (event.pageX + 10) + 'px';
    tooltip.style.top = (event.pageY - 20) + 'px';
}

function handleMouseLeave() {
    const tooltip = document.getElementById('tooltip');
    tooltip.style.display = 'none';
}

// Initialize map when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderMap);
} else {
    renderMap();
}
