package com.healthcare.gateway.config;

import com.healthcare.gateway.config.properties.CorsProperties;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsWebFilter;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;

@Configuration
public class CorsConfig {

  private final CorsProperties props;

  public CorsConfig(CorsProperties props) {
    this.props = props;
  }

  @Bean
  public CorsWebFilter corsWebFilter() {
    CorsConfiguration config = new CorsConfiguration();

    config.setAllowedOrigins(props.allowedOrigins());
    config.setAllowedMethods(props.allowedMethods());
    // Headers the browser is allowed to SEND
    config.setAllowedHeaders(props.allowedHeaders());

    // Headers the browser JS is allowed to READ from responses
    // X-User-Id and X-User-Role are NOT here — they're internal gateway→service headers only
    config.setExposedHeaders(props.exposedHeaders());
    config.setAllowCredentials(props.allowCredentials());
    config.setMaxAge(props.maxAgeSeconds());

    UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
    source.registerCorsConfiguration("/**", config);

    return new CorsWebFilter(source);
  }
}