const $ = (id) => document.getElementById(id);

const BASE = "https://speed.cloudflare.com";
const CIRCUMFERENCE = 2 * Math.PI * 100;
const startBtn = $("startBtn");

let running = false;

// Add a unique parameter to avoid cached responses.
function unique() {
    return `${Date.now()}-${Math.random()}`;
}

// Update the circular speedometer.
function updateGauge(mbps) {
    $("speed").textContent = mbps.toFixed(2);

    // The visual scale reaches its maximum at 1000 Mbps.
    const ratio = Math.min(mbps / 1000, 1);

    $("meter").style.strokeDashoffset =
        CIRCUMFERENCE * (1 - ratio);
}

function toMbps(bytes, seconds) {
    return (bytes * 8) / seconds / 1000000;
}

// Measure HTTP round-trip latency.
async function testPing() {
    $("status").textContent = "Testing latency...";

    const samples = [];

    for (let i = 0; i < 6; i++) {
        const start = performance.now();

        const response = await fetch(
            `${BASE}/__down?bytes=0&r=${unique()}`,
            { cache: "no-store" }
        );

        if (!response.ok) {
            throw new Error("Latency test failed");
        }

        await response.arrayBuffer();

        const elapsed = performance.now() - start;

        // Skip the first request to reduce connection setup bias.
        if (i > 0) samples.push(elapsed);
    }

    const average = samples.reduce((a, b) => a + b, 0)
        / samples.length;

    let differences = 0;

    for (let i = 1; i < samples.length; i++) {
        differences += Math.abs(samples[i] - samples[i - 1]);
    }

    const jitter = differences / (samples.length - 1);

    $("ping").textContent = average.toFixed(1);
    $("jitter").textContent = jitter.toFixed(1);
}

// Measure actual download throughput.
async function testDownload() {
    $("status").textContent = "Testing download speed...";

    const bytes = 25000000; // 25 MB
    const start = performance.now();

    const response = await fetch(
        `${BASE}/__down?bytes=${bytes}&r=${unique()}`,
        { cache: "no-store" }
    );

    if (!response.ok || !response.body) {
        throw new Error("Download test failed");
    }

    const reader = response.body.getReader();
    let received = 0;

    while (true) {
        const { done, value } = await reader.read();

        if (done) break;

        received += value.byteLength;

        const seconds = Math.max(
            (performance.now() - start) / 1000, 0.001
        );

        const speed = toMbps(received, seconds);

        updateGauge(speed);
        $("download").textContent = speed.toFixed(2);

        const percent = Math.min(
            100, Math.round(received / bytes * 100)
        );

        $("status").textContent =
            `Downloading test data... ${percent}%`;
    }

    const seconds = (performance.now() - start) / 1000;
    const speed = toMbps(received, seconds);

    $("download").textContent = speed.toFixed(2);
    updateGauge(speed);
}

// Measure actual upload throughput.
async function testUpload() {
    $("status").textContent = "Testing upload speed...";
    updateGauge(0);

    const bytes = 5000000; // 5 MB
    const data = new Uint8Array(bytes);

    const start = performance.now();

    const response = await fetch(`${BASE}/__up`, {
        method: "POST",
        body: data,
        cache: "no-store"
    });

    if (!response.ok) {
        throw new Error("Upload test failed");
    }

    await response.arrayBuffer();

    const seconds = (performance.now() - start) / 1000;
    const speed = toMbps(bytes, seconds);

    $("upload").textContent = speed.toFixed(2);
    updateGauge(speed);
}

// Start or repeat the full test.
async function startTest() {
    if (running) return;

    running = true;
    startBtn.disabled = true;
    startBtn.textContent = "Testing...";

    ["download", "upload", "ping", "jitter"].forEach(id => {
        $(id).textContent = "—";
    });

    updateGauge(0);

    try {
        await testPing();
        await testDownload();
        await testUpload();

        $("status").textContent = "✓ Speed test completed";
    } catch (error) {
        console.error(error);

        $("status").textContent =
            "Test failed. Check your connection and try again.";
    } finally {
        running = false;
        startBtn.disabled = false;
        startBtn.textContent = "Test Again";
    }
}

startBtn.addEventListener("click", startTest);