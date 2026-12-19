package com.ternal.shared.web;

import static org.assertj.core.api.Assertions.assertThat;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.NotBlank;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.orm.ObjectOptimisticLockingFailureException;
import org.springframework.test.web.servlet.assertj.MockMvcTester;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

// Tắt filter security: test này chỉ kiểm tra định dạng lỗi, phân quyền làm ở giai đoạn 1
@WebMvcTest(controllers = GlobalExceptionHandlerTest.ThuController.class)
@AutoConfigureMockMvc(addFilters = false)
@Import(GlobalExceptionHandlerTest.ThuController.class)
class GlobalExceptionHandlerTest {

    @Autowired
    MockMvcTester mvc;

    record ThuRequest(@NotBlank(message = "Không được để trống") String title) {}

    @RestController
    static class ThuController {
        @PostMapping("/thu/body")
        void body(@Valid @RequestBody ThuRequest req) {}

        @GetMapping("/thu/param")
        void param(@RequestParam @Max(value = 50, message = "Tối đa 50") int size) {}

        @GetMapping("/thu/xung-dot")
        void xungDot() {
            throw new ObjectOptimisticLockingFailureException("Article", 1L);
        }

        @GetMapping("/thu/loi")
        void loi() {
            throw new IllegalStateException("bí mật nội bộ");
        }
    }

    @Test
    void bodyKhongHopLeTraLoiTheoTungField() {
        var res = mvc.post().uri("/thu/body").contentType(MediaType.APPLICATION_JSON).content("{\"title\":\"\"}");
        assertThat(res).hasStatus(400).hasContentType(MediaType.APPLICATION_PROBLEM_JSON);
        assertThat(res).bodyJson().extractingPath("$.errors[0].field").isEqualTo("title");
        assertThat(res).bodyJson().extractingPath("$.errors[0].message").isEqualTo("Không được để trống");
    }

    @Test
    void thamSoKhongHopLeTraLoiTheoTenThamSo() {
        var res = mvc.get().uri("/thu/param?size=100");
        assertThat(res).hasStatus(400);
        assertThat(res).bodyJson().extractingPath("$.errors[0].field").isEqualTo("size");
        assertThat(res).bodyJson().extractingPath("$.errors[0].message").isEqualTo("Tối đa 50");
    }

    @Test
    void bodySaiDinhDangVanLaProblemDetail() {
        var res = mvc.post().uri("/thu/body").contentType(MediaType.APPLICATION_JSON).content("{khong-phai-json");
        assertThat(res).hasStatus(400).hasContentType(MediaType.APPLICATION_PROBLEM_JSON);
    }

    @Test
    void xungDotPhienBanTra409() {
        assertThat(mvc.get().uri("/thu/xung-dot")).hasStatus(409).hasContentType(MediaType.APPLICATION_PROBLEM_JSON);
    }

    @Test
    void loiKhongLuongTruocTra500KhongLoChiTiet() {
        var res = mvc.get().uri("/thu/loi");
        assertThat(res).hasStatus(500).hasContentType(MediaType.APPLICATION_PROBLEM_JSON);
        assertThat(res).bodyText().doesNotContain("bí mật nội bộ");
    }
}
