from google.colab import userdata
import subprocess, os

token = userdata.get('GH_TOKEN')
repo = "fibonacciwithgod-cmd/celly-semanggi"
os.chdir("/content/celly-semanggi")

subprocess.run(["git", "branch", "--show-current"], check=True)
try:
    subprocess.run(["git", "remote", "set-url", "origin",
                    f"https://{token}@github.com/{repo}.git"], check=True)
    subprocess.run(["git", "push", "-u", "origin", "main"], check=True)
finally:
    subprocess.run(["git", "remote", "set-url", "origin",
                    f"https://github.com/{repo}.git"], check=True)
print("selesai")
