# Jenkins CI/CD Setup Guide - Cloud Ready

Simple guide to set up Jenkins CI/CD pipeline for your portfolio in any cloud environment (AWS, Azure, GCP, DigitalOcean, etc.)

## 🚀 Quick Setup (5 Minutes)

### Step 1: Launch Cloud Server

**Minimum Requirements:**
- 2 CPU cores
- 4GB RAM  
- 20GB storage
- Ubuntu 22.04 or later

**Cloud Provider Examples:**
- AWS: t3.medium EC2 instance
- Azure: B2s Standard VM
- GCP: e2-medium instance
- DigitalOcean: $24/month droplet

### Step 2: Install Docker & Jenkins

SSH into your server and run:

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh
sudo usermod -aG docker $USER

# Install Jenkins
docker run -d \
  --name jenkins \
  --restart unless-stopped \
  -p 8080:8080 \
  -p 50000:50000 \
  -v jenkins_home:/var/jenkins_home \
  -v /var/run/docker.sock:/var/run/docker.sock \
  jenkins/jenkins:lts

# Wait 30 seconds, then get initial admin password
sleep 30
docker exec jenkins cat /var/jenkins_home/secrets/initialAdminPassword
```

**Copy the password shown!**

### Step 3: Configure Jenkins

1. Open browser: `http://YOUR_SERVER_IP:8080`
2. Paste the initial admin password
3. Click **Install suggested plugins**
4. Create admin user
5. Click **Save and Finish**

### Step 4: Install Required Plugins

1. Go to **Manage Jenkins → Plugins → Available plugins**
2. Search and install:
   - Docker Pipeline
   - Git Plugin
   - Pipeline
3. Click **Install without restart**

### Step 5: Give Jenkins Docker Access

```bash
# On your server
docker exec -u root jenkins bash -c "apt-get update && apt-get install -y docker.io"
docker exec -u root jenkins usermod -aG docker jenkins
docker restart jenkins
```

Wait 1 minute for Jenkins to restart.

### Step 6: Create Pipeline Job

1. In Jenkins, click **New Item**
2. Enter name: `portfolio`
3. Select **Pipeline**
4. Click **OK**

**Configure:**

**Build Triggers:**
- ☑️ Poll SCM
- Schedule: `H/5 * * * *` (checks every 5 minutes)

**Pipeline:**
- Definition: **Pipeline script from SCM**
- SCM: **Git**
- Repository URL: `https://github.com/your-username/your-repo.git`
- Branch: `*/main`
- Script Path: `Jenkinsfile`

Click **Save**

### Step 7: Run Your First Build

1. Click **Build Now**
2. Watch the progress
3. After completion, visit: `http://YOUR_SERVER_IP`

**Done! Your portfolio is live! 🎉**

---

## 📋 What The Pipeline Does

```
1. Checkout      → Clones your Git repository
2. Build         → Installs dependencies and builds React app
3. Docker Build  → Creates Docker image
4. Deploy        → Runs container on port 80
5. Health Check  → Verifies app is working
```

---

## 🔧 Troubleshooting

### Jenkins won't start
```bash
docker logs jenkins
docker restart jenkins
```

### Build fails: "Cannot connect to Docker"
```bash
docker exec -u root jenkins usermod -aG docker jenkins
docker restart jenkins
```

### Port 80 already in use
```bash
# Find what's using port 80
sudo lsof -i :80
# Stop it (usually Apache/Nginx)
sudo systemctl stop apache2
sudo systemctl stop nginx
```

### App not accessible from internet

**Configure Cloud Firewall:**

**AWS Security Group:**
- Port 22 (SSH)
- Port 80 (HTTP) 
- Port 8080 (Jenkins)

**Azure NSG / GCP Firewall:**
- Allow TCP ports: 22, 80, 8080

**DigitalOcean:**
- Create firewall rule for ports 22, 80, 8080

### Pipeline fails at npm install
```bash
# Increase Jenkins memory
docker stop jenkins
docker rm jenkins
docker run -d \
  --name jenkins \
  --restart unless-stopped \
  -p 8080:8080 \
  -p 50000:50000 \
  -e JAVA_OPTS="-Xmx2g" \
  -v jenkins_home:/var/jenkins_home \
  -v /var/run/docker.sock:/var/run/docker.sock \
  jenkins/jenkins:lts
```

---

## 🌟 Cloud Provider Specific Tips

### AWS EC2
```bash
# Get instance IP
curl http://169.254.169.254/latest/meta-data/public-ipv4

# Configure security group to allow ports 22, 80, 8080
```

### Azure VM
```bash
# Get public IP
curl -H Metadata:true "http://169.254.169.254/metadata/instance/network/interface/0/ipv4/ipAddress/0/publicIpAddress?api-version=2021-02-01&format=text"

# Open ports in Network Security Group
```

### GCP Compute Engine
```bash
# Get external IP
curl -H "Metadata-Flavor: Google" http://metadata.google.internal/computeMetadata/v1/instance/network-interfaces/0/access-configs/0/external-ip

# Create firewall rule
gcloud compute firewall-rules create allow-http-jenkins \
  --allow tcp:80,tcp:8080 --source-ranges 0.0.0.0/0
```

### DigitalOcean
- Droplet automatically has public IP
- Use Cloud Firewall or UFW:
```bash
sudo ufw allow 22
sudo ufw allow 80
sudo ufw allow 8080
sudo ufw enable
```

---

## 🔄 Auto-Deploy on Git Push

### Option 1: GitHub Webhook (Recommended)

1. In GitHub repo → **Settings → Webhooks**
2. Click **Add webhook**
3. Payload URL: `http://YOUR_SERVER_IP:8080/github-webhook/`
4. Content type: `application/json`
5. Select: **Just the push event**
6. Click **Add webhook**

7. In Jenkins job config:
   - Build Triggers: ☑️ **GitHub hook trigger for GITScm polling**

Now every push to GitHub automatically triggers build!

### Option 2: Poll SCM (Already configured)
Jenkins checks for changes every 5 minutes automatically.

---

## 📊 Monitoring

### View Application Logs
```bash
docker logs portfolio -f
```

### View Jenkins Logs
```bash
docker logs jenkins -f
```

### Check Container Status
```bash
docker ps
docker stats portfolio
```

---

## 🎯 Next Steps

### Add HTTPS (SSL)
```bash
# Install Certbot
sudo apt install certbot
sudo certbot certonly --standalone -d yourdomain.com

# Update Dockerfile to use port 443
# Add SSL certificates to nginx config
```

### Add Domain Name
1. Point your domain to server IP (A record)
2. Update nginx config with your domain
3. Add SSL certificate

### Scale with Docker Compose
Create `docker-compose.yml` for multi-container setup

### Add Monitoring
- Install Prometheus + Grafana
- Monitor container metrics
- Set up alerts

---

## 💡 Tips

1. **Backup Jenkins config:**
   ```bash
   docker run --rm -v jenkins_home:/data -v $(pwd):/backup ubuntu tar czf /backup/jenkins-backup.tar.gz /data
   ```

2. **Change default port:**
   - Edit Jenkinsfile, change `-p 80:80` to `-p 3000:80`
   - Access at: `http://YOUR_IP:3000`

3. **Multiple environments:**
   - Create separate branches: `dev`, `staging`, `main`
   - Create separate Jenkins jobs for each
   - Deploy to different ports

4. **View build history:**
   - Jenkins dashboard shows all builds
   - Click build number → **Console Output** for logs

---

## 🆘 Support

**Common Issues:**

| Issue | Solution |
|-------|----------|
| Jenkins UI not loading | `docker restart jenkins` |
| Build stuck | Click **Build** → **Console Output** to debug |
| Docker permission denied | Restart Jenkins container |
| Port conflict | Change port in Jenkinsfile |
| Out of disk space | `docker system prune -a` |

**Useful Commands:**
```bash
# Restart everything
docker restart jenkins
docker restart portfolio

# Clean up
docker system prune -a

# Check logs
docker logs jenkins --tail 100
docker logs portfolio --tail 100
```

---

## ✅ Success Checklist

- [ ] Server created in cloud
- [ ] Docker installed
- [ ] Jenkins running on port 8080
- [ ] Plugins installed
- [ ] Pipeline job created
- [ ] First build successful
- [ ] App accessible on port 80
- [ ] Webhook configured (optional)
- [ ] Firewall rules configured

**Your portfolio is now live with automated CI/CD! 🚀**
