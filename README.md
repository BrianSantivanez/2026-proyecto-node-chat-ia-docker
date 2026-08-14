## Commands

Create image from Dockerfile

```sh
# docker build -t IMAGE:VERSION .
docker build -t chatnode:2.0 .
```

Run container from image with name

```sh
# docker run --name CONTAINER_NAME IMAGE:VERSION .
docker run --name mi-proyecto-v2 -p 81:3000 chatnode:2.0
```

## Open the App

To see the chat open a browser and go to http://SERVER_IP:81/ (by example http://192.168.26.6:81/)

## Only if you are executing on VM. Troubleshooting Docker Network & DNS Issues (Ubuntu / VMware)

If you encounter `npm error code EAI_AGAIN` or `wget: bad address` errors during a `docker build` (meaning Docker containers cannot connect to the internet or resolve domains), follow this step-by-step guide to fix it.

### Step 1: Test Internet Access Inside Docker
Run a temporary Alpine container to check if Docker can resolve external domain names and reach external services:

```bash
docker run --rm -it alpine wget -qO- [https://registry.npmjs.org](https://registry.npmjs.org)
```

- Success indicator: If it returns {} or HTML text, internet resolution is working fine.

- Failure indicator: If it returns wget: bad address, Docker has a DNS resolution issue.

### Step 2 Configure Public DNS for Docker

If Docker lacks internet access, you need to assign public DNS servers explicitly to the Docker daemon.

1. Open or create the Docker daemon configuration file using `nano`:

    ```bash
    sudo nano /etc/docker/daemon.json
    ```

2. Add the following JSON block to the file:

    ```bash
    {
    "dns": ["8.8.8.8", "1.1.1.1"]
    }
    ```

    (Note: Save the file by pressing `Ctrl + O`, hitting `Enter`, and exiting with `Ctrl + X`).

### Step 3: Apply Changes by Restarting Docker

Restart the Docker service to load the new DNS configuration:

```bash
sudo systemctl restart docker
```

### Step 4: Verify the Connection Again

Run the test command one more time to make sure the fix worked:

```bash
docker run --rm -it alpine wget -qO- [https://registry.npmjs.org](https://registry.npmjs.org)
```

### Step 5: Clean Docker Build Cache

To ensure Docker doesn't hold onto stale build states or broken cache layers from previous failed attempts, clear the build cache:

```bash
docker builder prune -a
```

### Step 6: Build Your Image

Now you can successfully build your Docker image without needing the `--no-cache` flag:

```bash
docker build -t your-image-name .
```

