# OmniChannelHub

OmniChannelHub is a **WSO2 Micro Integrator** integration project that packages artifacts into a **Carbon Application (`.car`)** and can optionally build a **Docker image** via a Maven profile.

## Repository layout

```text
.
├── deployment/        # deployment resources (libs, configs, etc.)
├── mock-backends/     # mock services for local testing
├── src/               # integration project source and tests
├── .mvn/              # Maven wrapper settings (if used)
├── .gitignore
└── pom.xml
```

## Prerequisites

- **Java 8** (the build is configured with `source/target` 1.8)
- **Maven** (Maven 3.6+ recommended)
- *(Optional)* **Docker** (only if you want to build/run the container image)

## Build the Carbon Application (.car)

From the repo root:

```bash
mvn clean package
```

The generated `.car` will be created under `target/` (example):

- `target/OmniChannelHub_1.0.0.car`

## Run tests

This project is configured with the **Synapse Unit Test Maven Plugin**.

```bash
mvn test
```

## Docker image build (optional)

A Maven profile named `docker` is present to build the `.car` and then build a Docker image.

```bash
mvn -Pdocker clean package
```

### Default image name

The default image name is configured in `pom.xml` as:

- `omnichannelhub:1.0.0`

(You can change it via the `dockerfile.name` property in `pom.xml`.)

## Key build/runtime settings (from `pom.xml`)

- Micro Integrator runtime version: `4.6.0`
- Default test server port: `9008`

## Contributing

1. Fork the repository
2. Create a branch (e.g., `feature/my-change`)
3. Commit your changes
4. Open a pull request

## License

No license file is currently included. If you intend to make this project open source, add a `LICENSE` file (MIT / Apache-2.0 / etc.) and update this section.
