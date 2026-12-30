# Stage 1: Build Spring Boot JAR with Maven and JDK 17
FROM maven:3.9-eclipse-temurin-17 AS builder
WORKDIR /app

COPY pom.xml .
RUN mvn -B -DskipTests dependency:go-offline

COPY src ./src
RUN mvn -B -DskipTests clean package

# Stage 2: Minimal runtime image
FROM eclipse-temurin:17-jre-jammy AS runtime
WORKDIR /app

RUN useradd -r -u 1001 -g root appuser

COPY --from=builder /app/target/*.jar app.jar

EXPOSE 8080
USER 1001

ENTRYPOINT ["java", "-jar", "/app/app.jar"]