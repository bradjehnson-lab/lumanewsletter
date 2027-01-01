// Function to generate a random datetime between two dates
function randomDateTime() {
    // Define the range of datetime values
    var startDate = new window.Date("2024-06-12T22:54:28.135+01:00");
    var endDate = new window.Date("2024-06-18T22:00:33.811+01:00");
    console.log("endDate", endDate.getTime())
    return new window.Date(startDate.getTime() + Math.random() * (endDate.getTime() - startDate.getTime()));
}
// Function to generate a random number from a normal distribution
function normalDistribution(mean, stdDev) {
    var u = 0, v = 0;
    while(u === 0) u = Math.random();
    while(v === 0) v = Math.random();
    var z = Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
    return z * stdDev + mean;
}

function generateChartData() {
    // Generate random datetime values
    var numEntries = 150;
    var dateTimes = [];
    for (var i = 0; i < numEntries; i++) {
        dateTimes.push(randomDateTime().toISOString());
    }

    // Generate random y values with a normal distribution around the mean
    var mean = 1.9;
    var stdDev = 0.8;
    var yValues = [];
    for (var j = 0; j < numEntries; j++) {
        var y = normalDistribution(mean, stdDev);
        // Ensure y values stay within the desired range
        yValues.push(Math.max(0.2, Math.min(3.5, y)));
    }

    // Combine x and y into array
    var data = [];
    for (var k = 0; k < numEntries; k++) {
        data.push({x: dateTimes[k], y: yValues[k]});
    }

    return data;
}

export {
    generateChartData
}