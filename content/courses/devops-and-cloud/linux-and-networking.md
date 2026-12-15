## Most software runs on Linux

Nearly all servers, containers and cloud functions run Linux. Even if you develop on macOS or Windows, you will debug production on Linux. The terminal skills from the developer tools course carry over directly; here we add what matters on servers.

## Users, permissions and packages

```bash
whoami
sudo apt update && sudo apt install -y htop     # Debian/Ubuntu package manager
ls -l app.sh
# -rwxr-x--- 1 deploy deploy 512 Dec 15 10:00 app.sh
#  owner(rwx) group(r-x) others(---)
chmod 750 app.sh
```

Run services as a dedicated unprivileged user, never as root.

## Processes and services

```bash
htop                            # live CPU and memory per process
ps aux --sort=-%mem | head      # biggest memory users
systemctl status nginx          # services managed by systemd
journalctl -u myapp -f          # follow a service's logs
df -h                           # disk space
free -h                         # memory
```

"The disk is full" and "the process ran out of memory" are two of the most common production incidents. Know where to look.

## Networking fundamentals

- **IP address**: a machine's address on a network. Private ranges (`10.x`, `192.168.x`) are not reachable from the internet.
- **Port**: a number identifying a service on a machine: 22 SSH, 80 HTTP, 443 HTTPS, 5432 PostgreSQL.
- **DNS**: maps names to IP addresses. `A` records point to IPv4, `CNAME` records alias another name.
- **TCP** gives reliable ordered connections (HTTP, databases); **UDP** is faster but unreliable (video calls, DNS queries).
- **TLS** encrypts connections; certificates are free and automatic with Let's Encrypt.
- **Firewalls / security groups** control which ports are reachable from where.
- **Load balancers** spread traffic across servers; **reverse proxies** (nginx, Caddy) terminate TLS and forward requests to your app.

## Debugging connectivity

```bash
dig api.example.com            # what does DNS say?
curl -v https://api.example.com/health   # full request/response with TLS details
ss -tlnp                       # which ports are processes listening on?
nc -zv db.internal 5432        # can I reach that port?
```

A classic bug: your app listens on `127.0.0.1` (only reachable from the same machine or container) instead of `0.0.0.0` (all interfaces).

## SSH

```bash
ssh-keygen -t ed25519
ssh deploy@203.0.113.10
```

Use key-based authentication and disable password login on servers.

## Exercises

1. Start a Linux VM or use WSL or a container, create a user, and run a small web server as that user.
2. Use `dig`, `curl -v` and `ss` to trace how a request reaches a site you use, and explain each step.
3. Fill up a test disk or exhaust memory in a container and practice finding the cause with the commands above.
