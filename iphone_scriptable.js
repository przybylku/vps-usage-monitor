/**
 * VPS Status Widget for Scriptable
 * --------------------------------
 * Fetches VPS usage data from a JSON API endpoint and displays CPU, RAM, Disk,
 * and free storage information directly on your iOS home screen.
 *
 * Usage:
 * 1. Host an API on your VPS that returns JSON in the format:
 *    {
 *      "cpu_percent": number,
 *      "memory_percent": number,
 *      "disk_percent": number,
 *      "disk_free_gb": number,
 *      "time": ISO8601 string
 *    }
 * 2. Replace API_URL with your VPS public IP or domain.
 * 3. Add the script as a widget via Scriptable.
 *
 * License: MIT (feel free to modify and distribute)
 * Author: Jacob / Encodeo
 */

// === CONFIGURATION ===
const API_URL = "http://YOUR_VPS_IP:5001/status"; // Change to your VPS API URL
const WIDGET_SIZE = config.widgetFamily || "medium"; // "small", "medium", or "large"

// === FETCH DATA FROM API ===
let response = await new Request(API_URL).loadJSON();

// === CREATE WIDGET INSTANCE ===
let widget = new ListWidget();
widget.backgroundColor = new Color("#111111");
widget.setPadding(16, 16, 16, 16);

// === HEADER TITLE ===
let header = widget.addText("📊 VPS STATUS");
header.textColor = Color.white();
header.font = Font.boldSystemFont(16);
widget.addSpacer(8);

/**
 * Adds a row to the widget with a label and value
 * @param {string} label - The label text (e.g., "CPU")
 * @param {string} value - The value text (e.g., "50%")
 */
function addLine(label, value) {
  let line = widget.addText(`${label}: ${value}`);
  line.textColor = new Color("#00FFAA");
  line.font = Font.systemFont(14);
}

// === ADD VPS DATA TO WIDGET ===
addLine("🧠 CPU", `${response.cpu_percent} %`);
addLine("💾 RAM", `${response.memory_percent} %`);
addLine("📦 Disk", `${response.disk_percent} %`);
addLine("📉 Free", `${response.disk_free_gb} GB`);

// === FOOTER WITH LAST UPDATE TIME ===
widget.addSpacer();
let updateTime = new Date(response.time);
let footer = widget.addText("⏱ " + updateTime.toLocaleTimeString());
footer.textColor = Color.gray();
footer.font = Font.systemFont(12);

// === DISPLAY WIDGET ===
if (config.runsInWidget) {
  Script.setWidget(widget);
} else {
  widget.presentMedium();
}

Script.complete();
