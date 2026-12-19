package com.healthcare.gateway.config;

import org.springframework.cloud.gateway.filter.ratelimit.KeyResolver;
import org.springframework.cloud.gateway.filter.ratelimit.RedisRateLimiter;
import org.springframework.cloud.gateway.route.Route;
import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.Buildable;
import org.springframework.cloud.gateway.route.builder.PredicateSpec;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Primary;

@Configuration
public class RouteConfig {

  private final RateLimiterConfig rateLimiterConfig;

  public RouteConfig(RateLimiterConfig rateLimiterConfig) {
    this.rateLimiterConfig = rateLimiterConfig;
  }

  @Bean
  public RouteLocator routeLocator(RouteLocatorBuilder builder) {
    KeyResolver ipKey = rateLimiterConfig.ipKeyResolver();
    KeyResolver userKey = rateLimiterConfig.userIdKeyResolve();

    return builder.routes()

        // Public entry points (login/register), keyed by IP since X-User-Id isn't set yet.
        .route("auth-service", r -> rateLimited(r, "/api/auth/**", "lb://auth",
            authRateLimiter(), ipKey))
        .route("auth-service-user", r -> rateLimited(r, "/api/users/**", "lb://auth",
            standardRateLimiter(), userKey))

        // Authenticated routes: keyed by user ID.
        .route("patient-service", r -> rateLimited(r, "/api/patient/**", "lb://patient",
            standardRateLimiter(), userKey))
        .route("doctor-service", r -> rateLimited(r, "/api/doctor/**", "lb://doctor",
            standardRateLimiter(), userKey))
        .route("appointment-service", r -> rateLimited(r, "/api/appointment/**", "lb://appointment",
            standardRateLimiter(), userKey))
        .route("payment-service", r -> rateLimited(r, "/api/payment/**", "lb://payment",
            paymentRateLimiter(), userKey))
        .route("notification-service", r -> rateLimited(r, "/api/notification/**", "lb://notification",
            standardRateLimiter(), userKey))
        .route("feedback-service", r -> rateLimited(r, "/api/feedback/**", "lb://feedback",
            standardRateLimiter(), userKey))
        .route("admin-service", r -> rateLimited(r, "/api/admin/**", "lb://admin",
            adminRateLimiter(), userKey))
        .build();
  }

  /**
   * Build a load-balancer route with a Redis backed request rate limiter.
   */
  private Buildable<Route> rateLimited(PredicateSpec spec, String path, String uri, RedisRateLimiter rateLimiter,
                                       KeyResolver keyResolver) {
    return spec
        .path(path)
        .filters(f -> f.requestRateLimiter(c -> {
          c.setRateLimiter(rateLimiter);
          c.setKeyResolver(keyResolver);
        }))
        .uri(uri);
  }

  // RedisRateLimiter(replenishRate, burstCapacity, requestedTokens)
  //  - replenishRate: sustained requests/sec per key
  //  - burstCapacity: max burst size (token bucket ceiling)
  //  - requestedTokens: tokens consumed per request

  /**
   * Public auth routes (login, signup)
   * Higher limit since these are entry points and may have legitimate traffic.
   */
  @Bean
  public RedisRateLimiter authRateLimiter() {
    return new RedisRateLimiter(30, 60, 1);
  }

  /**
   * Standard routes for most authenticated service routes.
   */
  @Bean
  @Primary
  public RedisRateLimiter standardRateLimiter() {
    return new RedisRateLimiter(20, 40, 1);
  }

  /**
   * Stricter limit for payment routes.
   */
  @Bean
  public RedisRateLimiter paymentRateLimiter() {
    return new RedisRateLimiter(10, 20, 1);
  }

  /**
   * Strictest limit for admin routes, which are low-frequency by design
   */
  @Bean
  public RedisRateLimiter adminRateLimiter() {
    return new RedisRateLimiter(5, 10, 1);
  }
}
