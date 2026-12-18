package com.ternal;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.context.annotation.Import;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.test.context.ActiveProfiles;

@SpringBootTest
@ActiveProfiles("test")
@Import(TestcontainersConfiguration.class)
class BackendApplicationTests {

    @Autowired
    JdbcTemplate jdbc;

    @Test
    void contextLoadsVaFlywayDaChayMigration() {
        var versions = jdbc.queryForList(
                "select version from flyway_schema_history where success order by installed_rank", String.class);
        assertThat(versions).contains("1");

        var extensions = jdbc.queryForList("select extname from pg_extension", String.class);
        assertThat(extensions).contains("unaccent", "pg_trgm");
    }
}
