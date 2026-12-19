package com.ternal.shared.web;

import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.orm.ObjectOptimisticLockingFailureException;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.core.AuthenticationException;
import org.springframework.validation.method.ParameterValidationResult;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.method.annotation.HandlerMethodValidationException;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

/**
 * Mọi lỗi API trả về dạng {@link ProblemDetail} (RFC 9457).
 * Lỗi validation có thêm thuộc tính {@code errors}: danh sách {@code {field, message}}.
 * Lỗi chuẩn của Spring MVC (404, 405, body sai định dạng...) do lớp cha xử lý.
 */
@RestControllerAdvice
class GlobalExceptionHandler extends ResponseEntityExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(GlobalExceptionHandler.class);

    record FieldViolation(String field, String message) {}

    /** Body {@code @Valid} không hợp lệ. */
    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(
            MethodArgumentNotValidException ex, HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        var errors = ex.getBindingResult().getFieldErrors().stream()
                .map(e -> new FieldViolation(e.getField(), e.getDefaultMessage()))
                .toList();
        return validationProblem(errors, ex, headers, status, request);
    }

    /** Tham số {@code @RequestParam}, {@code @PathVariable}... có ràng buộc không hợp lệ. */
    @Override
    protected ResponseEntity<Object> handleHandlerMethodValidationException(
            HandlerMethodValidationException ex, HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        var errors = ex.getParameterValidationResults().stream()
                .flatMap(r -> r.getResolvableErrors().stream()
                        .map(e -> new FieldViolation(parameterName(r), e.getDefaultMessage())))
                .toList();
        return validationProblem(errors, ex, headers, status, request);
    }

    /** Hai người cùng sửa một bản ghi có {@code @Version}. */
    @ExceptionHandler(ObjectOptimisticLockingFailureException.class)
    ProblemDetail handleOptimisticLock(ObjectOptimisticLockingFailureException ex) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT,
                "Dữ liệu đã bị người khác thay đổi. Tải lại rồi thử lại.");
    }

    /** Lỗi không lường trước: ghi log đầy đủ, không lộ chi tiết ra client. */
    @ExceptionHandler(Exception.class)
    ProblemDetail handleUnexpected(Exception ex) throws Exception {
        // Để Spring Security tự trả 401/403
        if (ex instanceof AccessDeniedException || ex instanceof AuthenticationException) {
            throw ex;
        }
        log.error("Lỗi không xử lý được", ex);
        return ProblemDetail.forStatusAndDetail(HttpStatus.INTERNAL_SERVER_ERROR, "Đã có lỗi xảy ra.");
    }

    private ResponseEntity<Object> validationProblem(List<FieldViolation> errors, Exception ex,
            HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        var body = ProblemDetail.forStatusAndDetail(status, "Dữ liệu gửi lên không hợp lệ.");
        body.setProperty("errors", errors);
        return handleExceptionInternal(ex, body, headers, status, request);
    }

    private static String parameterName(ParameterValidationResult r) {
        var name = r.getMethodParameter().getParameterName();
        return name != null ? name : "arg" + r.getMethodParameter().getParameterIndex();
    }
}
