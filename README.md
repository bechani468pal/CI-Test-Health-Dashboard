# CI Test Health – Metrics Dashboard

## 1. Project Overview

The CI Test Health Metrics Dashboard is a web-based application designed to monitor and visualize software testing metrics from a simulated Continuous Integration (CI) pipeline.

The dashboard helps developers and QA engineers track software quality, identify testing failures, monitor defects, and make informed decisions about release readiness.

## 2. Objectives

- Monitor test pass rates and failure rates.
- Calculate defect density.
- Track test execution time.
- Monitor code coverage trends.
- Visualize testing data using interactive charts.
- Identify anomalies and generate automatic quality alerts.

## 3. Technologies Used

- HTML5 – Dashboard structure.
- CSS3 – Styling and responsive design.
- JavaScript – Data processing and dashboard functionality.
- Chart.js – Interactive data visualizations.
- JSON – Simulated testing dataset.
- Visual Studio Code – Development environment.

## 4. Features

### Testing Metrics
- Test Pass Rate
- Defect Density
- Average Execution Time
- Code Coverage

### Interactive Visualizations
- Test Execution Trend (Line Chart)
- Test Distribution (Doughnut Chart)
- Defect Comparison (Bar Chart)
- Code Coverage Trend (Line Chart)

### Filters
- Test Suite
- Test Type (Unit, Integration, System)
- Time Period (7, 15, and 30 days)

### Quality Insights and Alerts
- Detects low test pass rates.
- Identifies sudden defect increases.
- Highlights code coverage issues.
- Generates an overall testing summary.

## 5. Project Structure

```text
CI-Test-Health-Dashboard/
│
├── index.html
├── style.css
├── script.js
├── README.md
│
└── data/
    └── test-data.json
```

## 6. Dataset

The project uses a simulated dataset containing 30 days of CI test execution records.

The dataset includes:
- Date
- Test Suite
- Test Type
- Total Tests Run
- Passed Tests
- Failed Tests
- Skipped Tests
- Defects Found
- Execution Time
- Code Coverage

## 7. Installation and Execution

1. Download or clone the project repository.
2. Open the project folder in Visual Studio Code.
3. Install the Live Server extension.
4. Open index.html.
5. Right-click and select Open with Live Server.
6. The dashboard will open in your browser.

An internet connection is required to load the Chart.js CDN library.

## 8. Metric Calculations

**Test Pass Rate**

Passed Tests / (Passed Tests + Failed Tests) × 100

**Defect Density**

Defects Found / Executed Tests × 100

**Average Execution Time**

Total Execution Time / Number of Records

**Average Code Coverage**

Total Code Coverage / Number of Records

## 9. Real-World Applications

This dashboard can help software development teams:

- Monitor continuous integration pipeline health.
- Identify software quality problems.
- Track testing performance over time.
- Detect defect spikes.
- Evaluate release readiness.

## 10. Future Enhancements

- Integration with real CI/CD platforms such as Jenkins and GitHub Actions.
- Real-time testing metrics.
- Database integration.
- Exportable PDF and Excel reports.
- User authentication and role-based access.

## 11. Conclusion

The CI Test Health Metrics Dashboard demonstrates how software testing data can be transformed into meaningful visual insights.

It provides an interactive way to monitor testing performance, identify anomalies, and improve software quality through data-driven decisions.

---

**Project:** CI Test Health – Metrics Dashboard  
**Category:** Software Testing / Quality Assurance  
**Status:** Completed
