package com.ternal;

import static org.assertj.core.api.Assertions.assertThat;

import org.junit.jupiter.api.Test;
import org.springframework.modulith.core.ApplicationModule;
import org.springframework.modulith.core.ApplicationModules;

/** Kiểm tra ranh giới module: module chỉ được gọi API công khai của module khác, không có vòng phụ thuộc. */
class ModularityTests {

    static final ApplicationModules modules = ApplicationModules.of(BackendApplication.class);

    @Test
    void cacModuleTonTaiDungNhuThietKe() {
        assertThat(modules.stream().map(ApplicationModule::getName))
                .containsExactlyInAnyOrder(
                        "auth", "user", "category", "article", "media",
                        "comment", "moderation", "search", "shared");
    }

    @Test
    void khongViPhamRanhGioiModule() {
        modules.verify();
    }
}
