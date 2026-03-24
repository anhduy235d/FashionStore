package com.example.fashion_store.repository;

import com.example.fashion_store.entity.Order;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

public interface OrderRepository extends JpaRepository<Order, Integer> {

    List<Order> findByCustomer_IdOrderByCreatedAtDesc(Integer customerId);

    List<Order> findAllByOrderByCreatedAtDesc();

    @Query("""
        select distinct o from Order o
        left join fetch o.items i
        left join fetch i.variant v
        left join fetch v.product p
        left join fetch v.color c
        left join fetch v.size s
        left join fetch v.productColor pc
        left join fetch pc.color c2
        left join fetch o.paymentMethod pm
        where o.id = :orderId
    """)
    Optional<Order> findDetailById(@Param("orderId") Integer orderId);

    // ===================== DASHBOARD QUERIES =====================

    // Tổng doanh thu (đề xuất tính trên COMPLETED) = totalAmount + shippingFee
    @Query(value = """
        SELECT COALESCE(SUM(o.tong_gia + o.phi_giao_hang), 0)
        FROM don_dat_hang o
        WHERE o.trang_thai = 'COMPLETED'
    """, nativeQuery = true)
    Double totalRevenueCompleted();

    @Query(value = "SELECT COUNT(*) FROM don_dat_hang o", nativeQuery = true)
    Long totalOrders();

    @Query(value = "SELECT COUNT(*) FROM don_dat_hang o WHERE o.co_thanh_toan = true", nativeQuery = true)
    Long totalPaidOrders();

    @Query(value = "SELECT COUNT(*) FROM don_dat_hang o WHERE o.trang_thai = 'CANCELED'", nativeQuery = true)
    Long totalCanceledOrders();

    // Today / Range
    @Query(value = """
        SELECT COALESCE(SUM(o.tong_gia + o.phi_giao_hang), 0)
        FROM don_dat_hang o
        WHERE o.trang_thai = 'COMPLETED'
          AND o.ngay_tao >= :fromDt
          AND o.ngay_tao <  :toDt
    """, nativeQuery = true)
    Double revenueCompletedInRange(@Param("fromDt") LocalDateTime fromDt,
                                   @Param("toDt") LocalDateTime toDt);

    @Query(value = """
        SELECT COUNT(*)
        FROM don_dat_hang o
        WHERE o.ngay_tao >= :fromDt
          AND o.ngay_tao <  :toDt
    """, nativeQuery = true)
    Long ordersInRange(@Param("fromDt") LocalDateTime fromDt,
                       @Param("toDt") LocalDateTime toDt);

    // Revenue by day: trả về Object[] => [java.sql.Date, revenue, count]
    @Query(value = """
        SELECT DATE(o.ngay_tao) AS d,
               COALESCE(SUM(o.tong_gia + o.phi_giao_hang), 0) AS rev,
               COUNT(*) AS cnt
        FROM don_dat_hang o
        WHERE o.trang_thai = 'COMPLETED'
          AND o.ngay_tao >= :fromDt
          AND o.ngay_tao <  :toDt
        GROUP BY DATE(o.ngay_tao)
        ORDER BY DATE(o.ngay_tao)
    """, nativeQuery = true)
    List<Object[]> revenueByDay(@Param("fromDt") LocalDateTime fromDt,
                                @Param("toDt") LocalDateTime toDt);

    // Orders by status
    @Query(value = """
        SELECT o.trang_thai AS st, COUNT(*) AS cnt
        FROM don_dat_hang o
        WHERE o.ngay_tao >= :fromDt
          AND o.ngay_tao <  :toDt
        GROUP BY o.trang_thai
        ORDER BY cnt DESC
    """, nativeQuery = true)
    List<Object[]> ordersByStatus(@Param("fromDt") LocalDateTime fromDt,
                                  @Param("toDt") LocalDateTime toDt);
}
