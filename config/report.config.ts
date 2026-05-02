import { OrtoniReportConfig } from "ortoni-report";
import * as os from "os";

export const reportConfig: OrtoniReportConfig = {
  
  folderPath: "playwright-report",
  filename: "index.html",
  title: "LMS Playwright Automation Test Report",
  projectName: "LMS Playwright Automation",
  testType: "Functional",
  authorName: os.userInfo().username,
  base64Image: false,
  stdIO: false,
  meta: {
    "Test Cycle": "Feb, 2026",
    version: "4",
    description: "My automation suite",
    release: "0.6",
    platform: os.type(),
  },
};