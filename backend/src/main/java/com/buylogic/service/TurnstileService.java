package com.buylogic.service;

import com.buylogic.config.CloudflareProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestClient;

@Service
public class TurnstileService {

    private final CloudflareProperties cloudflareProperties;
    private final RestClient restClient;

    public TurnstileService(
            CloudflareProperties cloudflareProperties,
            RestClient.Builder restClientBuilder) {
        this.cloudflareProperties = cloudflareProperties;
        this.restClient = restClientBuilder.build();
    }

    public record TurnstileResponse(
            boolean success,
            @JsonProperty("error-codes") String[] errorCodes) {
    }

    public boolean verifyToken(String token) {
        if (token == null || token.isBlank()) {
            return false;
        }

        MultiValueMap<String, String> requestBody = new LinkedMultiValueMap<>();
        requestBody.add("secret", cloudflareProperties.getSecretKey());
        requestBody.add("response", token);

        try {
            TurnstileResponse response = restClient.post()
                    .uri(cloudflareProperties.getUrl())
                    .contentType(MediaType.APPLICATION_FORM_URLENCODED)
                    .body(requestBody)
                    .retrieve()
                    .body(TurnstileResponse.class);

            return response != null && response.success();
        } catch (Exception e) {
            return false;
        }
    }
}