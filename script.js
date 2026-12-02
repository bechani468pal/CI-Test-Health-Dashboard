
// ========================================
// CI TEST HEALTH DASHBOARD
// ========================================

// Global chart references
let trendChart;
let distributionChart;
let defectChart;
let coverageChart;

let testData = [];

// ========================================
// LOAD DATASET
// ========================================

async function loadData() {
    try {
        const response = await fetch("data/test-data.json");

        if (!response.ok) {
            throw new Error("Unable to load test dataset");
        }

        testData = await response.json();

        updateDashboard();

    } catch (error) {
        console.error("Dataset loading error:", error);

        document.getElementById("insights").innerHTML =
            `<div class="insight-item danger">
                Unable to load dataset. Please run the project using Live Server.
            </div>`;
    }
}

// ========================================
// FILTER DATA
// ========================================

function getFilteredData() {

    const suite = document.getElementById("suiteFilter").value;
    const type = document.getElementById("typeFilter").value;
    const period = Number(document.getElementById("periodFilter").value);

    let filtered = [...testData];

    if (suite !== "all") {
        filtered = filtered.filter(item => item.suite === suite);
    }

    if (type !== "all") {
        filtered = filtered.filter(item => item.type === type);
    }

    return filtered.slice(-period);
}

// ========================================
// UPDATE DASHBOARD
// ========================================

function updateDashboard() {

    const data = getFilteredData();

    if (data.length === 0) {
        document.getElementById("passRate").textContent = "N/A";
        document.getElementById("defectDensity").textContent = "N/A";
        document.getElementById("executionTime").textContent = "N/A";
        document.getElementById("codeCoverage").textContent = "N/A";

        destroyCharts();
        document.getElementById("insights").innerHTML =
            `<div class="insight-item warning">No records found for the selected filters.</div>`;
        return;
    }

    // Calculate totals
    const totalRun = data.reduce((sum, item) => sum + item.run, 0);
    const totalPassed = data.reduce((sum, item) => sum + item.passed, 0);
    const totalFailed = data.reduce((sum, item) => sum + item.failed, 0);
    const totalSkipped = data.reduce((sum, item) => sum + item.skipped, 0);
    const totalDefects = data.reduce((sum, item) => sum + item.defects, 0);

    const avgTime =
        data.reduce((sum, item) => sum + item.time, 0) / data.length;

    const avgCoverage =
        data.reduce((sum, item) => sum + item.coverage, 0) / data.length;

    // Calculate pass rate excluding skipped tests
    const executedTests = totalPassed + totalFailed;

    const passRate = executedTests > 0
        ? (totalPassed / executedTests) * 100
        : 0;

    // Defect density per 100 executed tests
    const defectDensity = executedTests > 0
        ? (totalDefects / executedTests) * 100
        : 0;

    // Update KPI cards
    document.getElementById("passRate").textContent =
        passRate.toFixed(2) + "%";

    document.getElementById("defectDensity").textContent =
        defectDensity.toFixed(2);

    document.getElementById("executionTime").textContent =
        avgTime.toFixed(2) + " min";

    document.getElementById("codeCoverage").textContent =
        avgCoverage.toFixed(2) + "%";

    // Generate charts and insights
    createCharts(data, totalPassed, totalFailed, totalSkipped);

    generateInsights(data, passRate, totalDefects);
}

// ========================================
// DESTROY OLD CHARTS
// ========================================

function destroyCharts() {

    [trendChart, distributionChart, defectChart, coverageChart]
        .forEach(chart => {
            if (chart) {
                chart.destroy();
            }
        });

    trendChart = null;
    distributionChart = null;
    defectChart = null;
    coverageChart = null;
}

// ========================================
// CREATE CHARTS
// ========================================

function createCharts(data, passed, failed, skipped) {

    destroyCharts();

    const labels = data.map(item => item.date);

    // Common chart settings
    Chart.defaults.color = "#cbd5e1";
    Chart.defaults.font.family = "Segoe UI";

    // 1. Test Execution Trend
    trendChart = new Chart(
        document.getElementById("trendChart"),
        {
            type: "line",

            data: {
                labels: labels,

                datasets: [
                    {
                        label: "Passed",
                        data: data.map(item => item.passed),
                        borderColor: "#10b981",
                        backgroundColor: "rgba(16,185,129,0.1)",
                        tension: 0.4
                    },
                    {
                        label: "Failed",
                        data: data.map(item => item.failed),
                        borderColor: "#ef4444",
                        backgroundColor: "rgba(239,68,68,0.1)",
                        tension: 0.4
                    }
                ]
            },

            options: {
                responsive: true,
                maintainAspectRatio: true
            }
        }
    );

    // 2. Test Distribution
    distributionChart = new Chart(
        document.getElementById("distributionChart"),
        {
            type: "doughnut",

            data: {
                labels: ["Passed", "Failed", "Skipped"],

                datasets: [{
                    data: [passed, failed, skipped],

                    backgroundColor: [
                        "#10b981",
                        "#ef4444",
                        "#f59e0b"
                    ],

                    borderWidth: 0
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: true
            }
        }
    );

    // 3. Defect Comparison
    defectChart = new Chart(
        document.getElementById("defectChart"),
        {
            type: "bar",

            data: {
                labels: labels,

                datasets: [{
                    label: "Defects Found",
                    data: data.map(item => item.defects),
                    backgroundColor: "#f97316",
                    borderRadius: 5
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: true
            }
        }
    );

    // 4. Code Coverage Trend
    coverageChart = new Chart(
        document.getElementById("coverageChart"),
        {
            type: "line",

            data: {
                labels: labels,

                datasets: [{
                    label: "Code Coverage %",
                    data: data.map(item => item.coverage),
                    borderColor: "#38bdf8",
                    backgroundColor: "rgba(56,189,248,0.15)",
                    fill: true,
                    tension: 0.4
                }]
            },

            options: {
                responsive: true,
                maintainAspectRatio: true,

                scales: {
                    y: {
                        min: 0,
                        max: 100
                    }
                }
            }
        }
    );
}

// ========================================
// AUTOMATIC INSIGHTS & ANOMALY DETECTION
// ========================================

function generateInsights(data, passRate, totalDefects) {

    const insights = [];

    const latest = data[data.length - 1];

    // Calculate latest pass rate
    const latestExecuted = latest.passed + latest.failed;

    const latestPassRate = latestExecuted > 0
        ? (latest.passed / latestExecuted) * 100
        : 0;

    // Pass rate alert
    if (latestPassRate < 90) {

        insights.push(`
            <div class="insight-item danger">
                <strong>Critical Alert:</strong>
                Latest test pass rate has dropped to
                ${latestPassRate.toFixed(2)}%.
                Investigate failing tests.
            </div>
        `);

    } else if (latestPassRate < 95) {

        insights.push(`
            <div class="insight-item warning">
                <strong>Warning:</strong>
                Latest test pass rate is below 95%.
            </div>
        `);

    } else {

        insights.push(`
            <div class="insight-item success">
                <strong>Healthy:</strong>
                Latest test pass rate is above 95%.
            </div>
        `);
    }

    // Defect spike detection
    const previous = data.slice(0, -1);

    if (previous.length > 0) {

        const averageDefects =
            previous.reduce((sum, item) => sum + item.defects, 0)
            / previous.length;

        if (latest.defects > averageDefects * 1.5) {

            insights.push(`
                <div class="insight-item danger">
                    <strong>Defect Spike:</strong>
                    ${latest.defects} defects detected today,
                    compared with the previous average of
                    ${averageDefects.toFixed(2)}.
                </div>
            `);
        }
    }

    // Coverage alert
    if (latest.coverage < 90) {

        insights.push(`
            <div class="insight-item warning">
                <strong>Coverage Alert:</strong>
                Code coverage is currently ${latest.coverage}%.
                Review untested code.
            </div>
        `);

    } else {

        insights.push(`
            <div class="insight-item success">
                <strong>Coverage Status:</strong>
                Code coverage is at a healthy level.
            </div>
        `);
    }

    // Overall summary
    insights.push(`
        <div class="insight-item">
            <strong>Overall Summary:</strong>
            ${data.length} days analyzed with an overall
            pass rate of ${passRate.toFixed(2)}%.
            A total of ${totalDefects} defects were recorded.
        </div>
    `);

    document.getElementById("insights").innerHTML =
        insights.join("");
}

// ========================================
// FILTER EVENT LISTENERS
// ========================================

document.getElementById("suiteFilter")
    .addEventListener("change", updateDashboard);

document.getElementById("typeFilter")
    .addEventListener("change", updateDashboard);

document.getElementById("periodFilter")
    .addEventListener("change", updateDashboard);

// ========================================
// START DASHBOARD
// ========================================

loadData();
