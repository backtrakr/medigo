package com.healthcare.notification.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

  private static final String BEARER_AUTH = "BearerAuth";

  @Value("${info.app.name}")
  private String name;

  @Value("${info.app.version}")
  private String version;

  @Value("${info.app.description}")
  private String description;

  @Bean
  public OpenAPI configOpenAPI() {
    return new OpenAPI()
        .info(buildInfo())
        .components(buildSecurityComponents())
        .addSecurityItem(new SecurityRequirement().addList(BEARER_AUTH));
  }

  private Info buildInfo() {
    return new Info()
        .title(name)
        .version(version)
        .description(description)
        .license(new License()
            .name("Apache 2.0")
            .url("https://www.apache.org/licenses/LICENSE-2.0.html"));
  }

  private Components buildSecurityComponents() {
    return new Components()
        .addSecuritySchemes(BEARER_AUTH, new SecurityScheme()
            .name("Authorization")
            .type(SecurityScheme.Type.HTTP)
            .scheme("bearer")
            .bearerFormat("JWT")
            .description("JWT Bearer token authentication"));
  }
}