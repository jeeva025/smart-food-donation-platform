# Stage 1: Build the application using Maven
FROM maven:3.8.5-openjdk-17 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
# This runs Maven inside the container, completely ignoring your local mvnw file!
RUN mvn clean package -DskipTests

# Stage 2: Run the application using a lightweight Java environment
FROM openjdk:17-jdk-slim
WORKDIR /app
# Copy the compiled JAR file from the build stage
COPY --from=build /app/target/*.jar app.jar
# Expose the port your Spring Boot app runs on
EXPOSE 8080
# Boot up the application
ENTRYPOINT ["java", "-jar", "app.jar"]