# 📊 VPS Monitor — Python API + iOS Scriptable Widget

**VPS Monitor** is an open-source monitoring solution that:

- Runs a **Python API** on your VPS to report CPU, RAM, Disk, and uptime.
- Displays live VPS stats on your **iOS home screen** using the [Scriptable](https://scriptable.app/) app.
- Sends **daily email reports** and **instant alerts** when your site or Apache goes down.
- Runs continuously with **PM2**.

---

## 🚀 Features

- **VPS Resource Monitoring** (CPU, RAM, Disk usage, free space)
- **Site Uptime Check**
- **Apache Service Status Check**
- **Daily Email Reports** (09:00 server time)
- **Instant Alerts** if the site/service goes down
- **iOS Home Screen Widget**
- **PM2 Support** for persistent monitoring

---

## 📦 Requirements

### On VPS (Backend API)

- Python 3.8+
- Flask, psutil, requests
- SMTP account (e.g., Gmail App Password)

### On iPhone (Frontend Widget)

- Scriptable app from App Store
- Access to your VPS API endpoint

---

## 🖥 1. VPS Setup

1. Clone the repository:

```bash
git clone https://github.com/yourusername/vps-monitor.git
cd vps-monitor
```

2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Edit the configuration in `config.py` to match your VPS and email settings.
4. Start the API server:

```bash
python vps_monitor.py
```

---

## ⏳ 2. Continuous Monitoring with PM2

1. Install PM2:

```bash
npm install -g pm2
```

2. Start the monitoring script:

```bash
pm2 start run_monitor_loop.py --interpreter python3 --name vps-watcher
pm2 save
```

---

## 📧 3. Daily Email Reports

Set up a cron job to send reports at 09:00:

```bash
crontab -e
```

Add:

```bash
0 9 * * * /usr/bin/python3 /path/to/vps_monitor.py --daily
```

---

## 📱 4. iOS Scriptable Widget

1. Install Scriptable from the App Store.
2. Create a new script in Scriptable and paste the code from `widget.js` in this repo.
3. Replace `API_URL` with your VPS IP or domain.
4. Add the widget to your home screen and select the script.

---

## 🛠 Security Recommendations

- Use HTTPS for your API (Nginx reverse proxy + SSL)
- Restrict API access to trusted IPs
- Use Gmail App Passwords or a dedicated SMTP account

---

## 📜 License

MIT License — free to use, modify, and distribute.

---

## 💡 Future Ideas

- Telegram/Discord alert integration
- Multiple VPS support in one widget
- Historical usage charts
- Web dashboard for logs
