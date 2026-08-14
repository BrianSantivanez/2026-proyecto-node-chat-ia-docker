## Commands

Create image from Dockerfile

```sh
# docker build -t IMAGE:VERSION .
docker build -t chatnode:1.0 .
```

Run container from image without name

```sh
# docker run IMAGE:VERSION
docker run chatnode:1.0
```

Run container from image with name

```sh
# docker run --name CONTAINER_NAME IMAGE:VERSION .
docker run --name mi-proyecto chatnode:1.0
```
