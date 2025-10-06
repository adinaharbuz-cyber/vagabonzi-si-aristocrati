# Deployment Guide for Hostinger VPS (Node.js)

## Overview
This guide explains how to deploy your Vagabonzi și Aristocrați podcast website to Hostinger VPS with Node.js support.

**Important:** Hostinger requires a VPS plan for Node.js applications (shared hosting doesn't support Node.js).

## Prerequisites
- Hostinger VPS plan (starts at ~$5-7/month)
- MailerLite API key (already configured)
- Basic SSH knowledge
- Your domain name

---

## Step 1: Prepare Your Code for Production

### 1.1 Build the Application
Before deploying, you need to build your application:

```bash
npm run build
```

This creates:
- Production-optimized frontend files in `dist/client`
- Bundled backend server in `dist/index.js`

### 1.2 Environment Variables
You'll need to set these on your VPS:
- `MAILERLITE_API_KEY` - Your MailerLite API key
- `NODE_ENV=production`

---

## Step 2: Set Up Hostinger VPS

### 2.1 Purchase VPS
1. Go to Hostinger VPS section
2. Choose a plan (KVM 1 or KVM 2 recommended)
3. Select OS template: **Ubuntu 24.04 64bit with Node.js and OpenLiteSpeed** (easiest)
   - Or plain Ubuntu if you prefer manual setup
4. Set root password and SSH key (optional)
5. Wait ~5 minutes for VPS provisioning

### 2.2 Connect via SSH
```bash
ssh root@YOUR_VPS_IP
```
Enter your password when prompted.

---

## Step 3: Install Required Software

### 3.1 Update System
```bash
sudo apt update && sudo apt upgrade -y
```

### 3.2 Install Node.js (if not using Node.js template)
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
node -v && npm -v  # Verify installation
```

### 3.3 Install PM2 (Process Manager)
PM2 keeps your app running 24/7 and auto-restarts on crashes:
```bash
sudo npm install -g pm2
```

### 3.4 Install Nginx (Reverse Proxy)
```bash
sudo apt install nginx -y
sudo systemctl enable nginx
sudo systemctl start nginx
sudo ufw allow 'Nginx Full'  # Open firewall
```

---

## Step 4: Deploy Your Application

### 4.1 Create App Directory
```bash
mkdir -p /var/www/vagabonzi
cd /var/www/vagabonzi
```

### 4.2 Upload Your Built Application
You have several options:

**Option A: Using Git (Recommended)**
```bash
# If your code is on GitHub
git clone https://github.com/yourusername/yourrepo.git .
npm install --production
npm run build
```

**Option B: Using SCP/SFTP**
From your local machine:
```bash
# Copy all files to VPS
scp -r ./* root@YOUR_VPS_IP:/var/www/vagabonzi/
```

Then on VPS:
```bash
cd /var/www/vagabonzi
npm install --production
```

### 4.3 Set Environment Variables
```bash
nano /var/www/vagabonzi/.env
```

Add:
```
NODE_ENV=production
MAILERLITE_API_KEY=your_mailerlite_api_key_here
PORT=5000
```

### 4.4 Start App with PM2
```bash
cd /var/www/vagabonzi
pm2 start dist/index.js --name vagabonzi-podcast
pm2 save
pm2 startup
# Run the command that PM2 outputs
```

### 4.5 Verify App is Running
```bash
pm2 list              # Should show "vagabonzi-podcast" as online
pm2 logs vagabonzi-podcast  # View logs
curl localhost:5000   # Test locally
```

---

## Step 5: Configure Nginx

### 5.1 Create Nginx Configuration
```bash
sudo nano /etc/nginx/sites-available/vagabonzi
```

### 5.2 Add This Configuration
```nginx
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;  # Replace with your domain

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

### 5.3 Enable Site
```bash
sudo ln -s /etc/nginx/sites-available/vagabonzi /etc/nginx/sites-enabled/
sudo nginx -t  # Test configuration
sudo systemctl reload nginx
```

---

## Step 6: Point Your Domain to VPS

### 6.1 Get VPS IP Address
```bash
curl ifconfig.me
```

### 6.2 Update DNS Records
In Hostinger's domain manager (or wherever your domain is):
1. Go to DNS/Zone Editor
2. Add/Update A Record:
   - **Type**: A
   - **Name**: @ (for root domain)
   - **Value**: Your VPS IP address
   - **TTL**: 3600
3. Add another A Record for www:
   - **Name**: www
   - **Value**: Your VPS IP address

Wait 10-60 minutes for DNS propagation.

---

## Step 7: Enable HTTPS (SSL)

### 7.1 Install Certbot
```bash
sudo apt install certbot python3-certbot-nginx -y
```

### 7.2 Get SSL Certificate
```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Follow the prompts:
- Enter your email
- Agree to terms
- Choose redirect option (option 2 recommended)

### 7.3 Test Auto-Renewal
```bash
sudo certbot renew --dry-run
```

Your site should now be accessible via HTTPS! 🎉

---

## Useful PM2 Commands

```bash
pm2 list                       # List all apps
pm2 restart vagabonzi-podcast  # Restart app
pm2 stop vagabonzi-podcast     # Stop app
pm2 logs vagabonzi-podcast     # View logs
pm2 monit                      # Real-time monitoring
pm2 delete vagabonzi-podcast   # Remove from PM2
```

---

## Updating Your Application

When you make changes:

```bash
# On local machine: build and push to Git
git add .
git commit -m "Update"
git push

# On VPS:
cd /var/www/vagabonzi
git pull
npm install --production
npm run build
pm2 restart vagabonzi-podcast
```

---

## Troubleshooting

### App Not Accessible
```bash
pm2 logs vagabonzi-podcast  # Check app logs
sudo systemctl status nginx  # Check Nginx
sudo tail -f /var/log/nginx/error.log  # Nginx errors
```

### Port Issues
```bash
sudo lsof -i :5000  # Check what's using port 5000
pm2 restart vagabonzi-podcast
```

### MailerLite Not Working
```bash
# Check if API key is set
pm2 logs vagabonzi-podcast | grep MailerLite
```

---

## Cost Estimate (2025)

- **VPS Hosting**: $5-10/month (KVM 1 or KVM 2)
- **Domain**: ~$10-15/year (if not already owned)
- **SSL Certificate**: FREE (via Let's Encrypt)
- **MailerLite**: FREE up to 1,000 subscribers

**Total**: ~$5-10/month

---

## Alternative: Hostinger CloudPanel

For easier GUI-based deployment:
1. Install CloudPanel template on VPS
2. Access at `https://YOUR_VPS_IP:8443`
3. Create Node.js site via GUI
4. Upload files and configure

---

## Questions?

Common issues and solutions are in the troubleshooting section above.
For Hostinger-specific support: https://support.hostinger.com
