package com.ternal;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.context.annotation.Import;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.assertj.MockMvcTester;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
@Import(TestcontainersConfiguration.class)
class BackendApplicationTests {

    @Autowired
    JdbcTemplate jdbc;

    @Autowired
    MockMvcTester mvc;

    @Test
    void contextLoadsVaFlywayDaChayMigration() {
        var versions = jdbc.queryForList(
                "select version from flyway_schema_history where success order by installed_rank", String.class);
        assertThat(versions).contains("1");

        var extensions = jdbc.queryForList("select extname from pg_extension", String.class);
        assertThat(extensions).contains("unaccent", "pg_trgm");
    }

    @Test
    void healthVaTaiLieuApiKhongCanDangNhap() {
        assertThat(mvc.get().uri("/actuator/health/liveness")).hasStatus(200);
        assertThat(mvc.get().uri("/v3/api-docs")).hasStatus(200);
        assertThat(mvc.get().uri("/swagger-ui/index.html")).hasStatus(200);
    }

    @Test
    void duongDanKhacPhaiDangNhap() {
        assertThat(mvc.get().uri("/api/v1/bat-ky")).hasStatus(401);
    }
}
