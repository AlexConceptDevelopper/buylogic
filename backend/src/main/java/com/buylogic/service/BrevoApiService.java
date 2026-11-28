package com.buylogic.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClient;

import java.util.List;
import java.util.Map;

@Service
public class BrevoApiService {

    private static final String BREVO_SMTP_URL = "https://api.brevo.com/v3/smtp/email";

    private final RestClient restClient;
    private final String apiKey;
    private final String mailFrom;

    public BrevoApiService(
            RestClient.Builder restClientBuilder,
            @Value("${brevo.api.key}") String apiKey,
            @Value("${app.mail.from}") String mailFrom) {
        this.restClient = restClientBuilder.build();
        this.apiKey = apiKey;
        this.mailFrom = mailFrom;
    }

    public void sendTransactionalEmail(String toEmail, String subject, String htmlContent) {
        Map<String, Object> body = Map.of(
                "sender", Map.of("email", mailFrom, "name", "BuyLogic"),
                "to", List.of(Map.of("email", toEmail)),
                "subject", subject,
                "htmlContent", htmlContent
        );

        try {
            ResponseEntity<String> response = restClient.post()
                    .uri(BREVO_SMTP_URL)
                    .contentType(MediaType.APPLICATION_JSON)
                    .header("api-key", apiKey)
                    .body(body)
                    .retrieve()
                    .toEntity(String.class);

            System.out.println(">>> E-mail Brevo API envoyé avec succès : " + response.getStatusCode());
        } catch (Exception e) {
            System.err.println(">>> Erreur lors de l'envoi de l'e-mail via l'API Brevo : " + e.getMessage());
            throw new RuntimeException("E-mail sending failed", e);
        }
    }
}