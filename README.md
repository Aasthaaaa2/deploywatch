# DeployWatch : Automated Deployment and Monitoring
A Dockerized Node.js app deployed to AWS EC2 through GitHub Actions, with server monitoring using Prometheus and Grafana.

## Architecture :

git push -> GitHub Actions -> SSH -> AWS EC2
User -> Nginx -> Node.js App
Node Exporter -> Prometheus -> Grafana

All app and monitoring containers run on the EC2 instance using Docker Compose.

## Run the project Locally
git clone https://github.com/Aasthaaaa2/deploywatch
cd deploywatch
docker compose up -d --build app nginx

Then, open http://localhost
Node exporter is configured for a linux host, so run the full stack on Linux or EC2.

docker compose up -d --build

## Deployment
1. Launch an Ubuntu EC2 instance, install Docker and clone this repository into the home folder.
2. Allow inbound ports 80(HTTP) and 22(SSH).
3. Add the repository secrets EC2_HOST, EC2_KEY.
4. Push to main. The workflow connects over SSH, pulls the code and rebuilds the containers.

## Monitoring
Grafana is only reachable through the SSH tunnel.
ssh -i key.pem -L 3001:localhost:3001 ubuntu@YOUR_EC2_IP

Then, open http://localhost:3001, change the default password (Initially, username: admin and password:admin), add the data source
http://prometheus:9090 and import dashboard 1860


