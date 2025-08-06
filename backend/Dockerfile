# Stage 1: Build with Maven
FROM maven:3.9.9-eclipse-temurin-23 AS build

WORKDIR /app

COPY pom.xml .

COPY src ./src

RUN mvn clean package -DskipTests

# Stage 2: Runtime environment with JDK
FROM eclipse-temurin:23-jdk

WORKDIR /app

COPY --from=build /app/target/*.jar backend.jar

ENTRYPOINT ["java", "-jar", "backend.jar"]