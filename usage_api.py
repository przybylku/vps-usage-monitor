from flask import Flask, jsonify
import psutil
import platform
import datetime

app = Flask(__name__)

@app.route("/status", methods=["GET"])
def get_status():
    cpu = psutil.cpu_percent(interval=1)
    memory = psutil.virtual_memory()
    disk = psutil.disk_usage('/')

    response = {
        "time": datetime.datetime.now().isoformat(),
        "hostname": platform.node(),
        "cpu_percent": cpu,
        "memory_percent": memory.percent,
        "disk_percent": disk.percent,
        "disk_free_gb": round(disk.free / (1024 ** 3), 2),
        "memory_total_gb": round(memory.total / (1024 ** 3), 2)
    }
    return jsonify(response)

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5001)