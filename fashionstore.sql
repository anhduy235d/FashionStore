-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Máy chủ: 127.0.0.1:3306
-- Thời gian đã tạo: Th1 19, 2026 lúc 08:49 AM
-- Phiên bản máy phục vụ: 8.2.0
-- Phiên bản PHP: 8.2.13

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Cơ sở dữ liệu: `fashionstore`
--

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `binh_luan`
--

DROP TABLE IF EXISTS `binh_luan`;
CREATE TABLE IF NOT EXISTS `binh_luan` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ngay_binh_luan` datetime(6) DEFAULT NULL,
  `noi_dung` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  `chi_tiet_don_hang_id` int DEFAULT NULL,
  `khach_hang_ma_khach_hang` int DEFAULT NULL,
  `hinh_anh` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `duyet` bit(1) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKlg373skcck6al37eokiwyvqve` (`chi_tiet_don_hang_id`),
  KEY `FKiqd3ex6t436h4xeenf40j270a` (`khach_hang_ma_khach_hang`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `chi_tiet_doi_tra`
--

DROP TABLE IF EXISTS `chi_tiet_doi_tra`;
CREATE TABLE IF NOT EXISTS `chi_tiet_doi_tra` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ly_do_chi_tiet` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `so_luong_doi` int NOT NULL,
  `chi_tiet_don_hang_id` int DEFAULT NULL,
  `phieu_doi_tra_ma_phieu` int DEFAULT NULL,
  `hinh_anh_minh_chung` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ly_do` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKcja0a2mbpwwdr9thfbs912tps` (`chi_tiet_don_hang_id`),
  KEY `FKrtto7whjhtvadgbd9smne26ok` (`phieu_doi_tra_ma_phieu`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `chi_tiet_doi_tra`
--

INSERT INTO `chi_tiet_doi_tra` (`id`, `ly_do_chi_tiet`, `so_luong_doi`, `chi_tiet_don_hang_id`, `phieu_doi_tra_ma_phieu`, `hinh_anh_minh_chung`, `ly_do`) VALUES
(1, 'Sản phẩm không vừa', 1, 14, 12, '', NULL),
(2, 'Sai màu', 1, 13, 13, '/uploads/returns/ccad42f2-7d66-457a-8666-eb4a4db66a27.jpg', NULL),
(3, 'L', 1, 20, 14, '/uploads/returns/ce7b4370-0d7e-4d35-881b-c98e81a02499.jpg', NULL),
(4, '', 1, 56, 15, '', NULL),
(5, 'Sai màu', 1, 55, 16, '', NULL),
(6, '', 1, 59, 17, '', NULL),
(7, 'Sai màu', 1, 86, 18, '', NULL),
(8, '', 1, 88, 19, '/uploads/returns/4373726f-95d0-4b0c-821d-4d5e9101de2d.png', NULL),
(9, '', 1, 89, 20, '/uploads/returns/a33a2ef2-dc6d-42df-b37d-4249a59d5a9a.jpg', NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `chi_tiet_don_hang`
--

DROP TABLE IF EXISTS `chi_tiet_don_hang`;
CREATE TABLE IF NOT EXISTS `chi_tiet_don_hang` (
  `id` int NOT NULL AUTO_INCREMENT,
  `don_gia` double NOT NULL,
  `so_luong` int NOT NULL,
  `so_tien_giam_gia` double NOT NULL,
  `chi_tiet_san_pham_id` int DEFAULT NULL,
  `don_dat_hang_ma_don_hang` int DEFAULT NULL,
  `thanh_tien` double DEFAULT NULL,
  `ma_don_dat_hang` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FK18h5pc2yr2axs3dshx8b5dsb7` (`chi_tiet_san_pham_id`),
  KEY `FKdn91k1xw2be1rbt0rnf27akty` (`don_dat_hang_ma_don_hang`)
) ENGINE=InnoDB AUTO_INCREMENT=94 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `chi_tiet_don_hang`
--

INSERT INTO `chi_tiet_don_hang` (`id`, `don_gia`, `so_luong`, `so_tien_giam_gia`, `chi_tiet_san_pham_id`, `don_dat_hang_ma_don_hang`, `thanh_tien`, `ma_don_dat_hang`) VALUES
(1, 179000, 4, 0, 1, 1, NULL, NULL),
(2, 179000, 1, 0, 1, 2, NULL, NULL),
(5, 235000, 2, 0, 5, 6, NULL, NULL),
(6, 255000, 1, 0, 6, 6, NULL, NULL),
(7, 235000, 2, 0, 5, 6, NULL, NULL),
(8, 255000, 1, 0, 6, 6, NULL, NULL),
(9, 179000, 1, 0, 1, 7, NULL, NULL),
(10, 159000, 1, 0, 2, 7, NULL, NULL),
(11, 159000, 1, 0, 5, 7, NULL, NULL),
(12, 259000, 1, 0, 84, 8, NULL, NULL),
(13, 159000, 2, 0, 128, 8, NULL, NULL),
(14, 159000, 1, 0, 8, 9, NULL, NULL),
(15, 159000, 1, 0, 9, 10, NULL, NULL),
(16, 189000, 1, 0, 12, 10, NULL, NULL),
(17, 204000, 1, 0, 10, 11, NULL, NULL),
(18, 159000, 1, 0, 6, 12, NULL, NULL),
(19, 174000, 3, 0, 128, 12, NULL, NULL),
(20, 279000, 1, 0, 33, 13, NULL, NULL),
(21, 159000, 1, 0, 6, 14, NULL, NULL),
(22, 159000, 1, 47700, 3, 15, NULL, NULL),
(23, 159000, 1, 47700, 9, 15, NULL, NULL),
(24, 174000, 1, 52200, 128, 15, NULL, NULL),
(25, 279000, 1, 0, 33, 16, NULL, NULL),
(26, 174000, 2, 0, 128, 16, NULL, NULL),
(27, 174000, 1, 0, 128, 17, NULL, NULL),
(28, 159000, 1, 0, 3, 18, NULL, NULL),
(29, 159000, 1, 0, 9, 19, NULL, NULL),
(30, 159000, 1, 0, 2, 20, NULL, NULL),
(31, 159000, 1, 0, 2, 21, NULL, NULL),
(32, 179000, 1, 0, 1, 22, NULL, NULL),
(33, 174000, 1, 0, 128, 23, NULL, NULL),
(34, 174000, 1, 0, 128, 24, NULL, NULL),
(35, 279000, 1, 0, 33, 25, NULL, NULL),
(36, 200000, 1, 0, 139, 26, NULL, NULL),
(37, 179000, 1, 0, 152, 27, NULL, NULL),
(38, 210000, 1, 0, 140, 28, NULL, NULL),
(39, 199000, 1, 0, 149, 29, NULL, NULL),
(40, 199000, 1, 0, 149, 30, NULL, NULL),
(41, 199000, 1, 0, 81, 31, NULL, NULL),
(42, 179000, 1, 0, 152, 32, NULL, NULL),
(43, 179000, 1, 0, 152, 33, NULL, NULL),
(44, 199000, 1, 0, 149, 34, NULL, NULL),
(45, 259000, 1, 0, 87, 35, NULL, NULL),
(46, 189000, 1, 0, 12, 36, NULL, NULL),
(47, 199000, 1, 0, 15, 37, NULL, NULL),
(48, 189000, 1, 0, 12, 38, NULL, NULL),
(49, 174000, 1, 0, 128, 39, NULL, NULL),
(50, 189000, 1, 0, 12, 40, NULL, NULL),
(51, 159000, 1, 0, 6, 41, NULL, NULL),
(52, 174000, 1, 0, 128, 42, NULL, NULL),
(53, 159000, 1, 0, 3, 43, NULL, NULL),
(54, 179000, 1, 0, 147, 44, NULL, NULL),
(55, 174000, 1, 0, 128, 45, NULL, NULL),
(56, 159000, 1, 0, 2, 46, NULL, NULL),
(57, 159000, 1, 0, 3, 46, NULL, NULL),
(58, 159000, 1, 0, 3, 47, NULL, NULL),
(59, 174000, 1, 0, 128, 47, NULL, NULL),
(60, 159000, 1, 0, 2, 48, NULL, NULL),
(61, 159000, 1, 0, 3, 48, NULL, NULL),
(62, 174000, 1, 0, 128, 49, NULL, NULL),
(63, 174000, 1, 0, 128, 50, NULL, NULL),
(64, 150000, 1, 0, 173, 51, NULL, NULL),
(65, 150000, 1, 0, 173, 52, NULL, NULL),
(66, 150000, 1, 0, 176, 53, NULL, NULL),
(67, 179000, 1, 0, 7, 54, NULL, NULL),
(68, 299000, 1, 0, 39, 55, NULL, NULL),
(69, 159000, 1, 0, 3, 56, NULL, NULL),
(70, 159000, 1, 0, 9, 57, NULL, NULL),
(71, 159000, 1, 0, 3, 58, NULL, NULL),
(72, 189000, 1, 0, 148, 59, NULL, NULL),
(73, 174000, 1, 0, 128, 60, NULL, NULL),
(74, 200000, 1, 0, 139, 61, NULL, NULL),
(75, 210000, 1, 0, 140, 61, NULL, NULL),
(76, 210000, 1, 0, 140, 62, NULL, NULL),
(77, 159000, 1, 0, 8, 63, NULL, NULL),
(78, 174000, 1, 0, 128, 64, NULL, NULL),
(79, 174000, 1, 0, 128, 65, NULL, NULL),
(80, 159000, 1, 0, 9, 66, NULL, NULL),
(81, 174000, 1, 0, 128, 67, NULL, NULL),
(82, 159000, 1, 0, 9, 68, NULL, NULL),
(83, 174000, 1, 0, 128, 69, NULL, NULL),
(84, 174000, 1, 0, 128, 70, NULL, NULL),
(85, 179000, 1, 0, 1, 71, NULL, NULL),
(86, 159000, 1, 0, 9, 72, NULL, NULL),
(87, 159000, 1, 0, 3, 73, NULL, NULL),
(88, 174000, 1, 0, 128, 74, NULL, NULL),
(89, 299000, 1, 0, 39, 75, NULL, NULL),
(90, 159000, 1, 0, 3, 76, NULL, NULL),
(91, 174000, 1, 0, 128, 77, NULL, NULL),
(92, 199000, 1, 0, 15, 78, NULL, NULL),
(93, 174000, 1, 0, 128, 79, NULL, NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `chi_tiet_phieu_doi_tra`
--

DROP TABLE IF EXISTS `chi_tiet_phieu_doi_tra`;
CREATE TABLE IF NOT EXISTS `chi_tiet_phieu_doi_tra` (
  `id` int NOT NULL AUTO_INCREMENT,
  `hinh_anh_minh_chung` varchar(255) DEFAULT NULL,
  `so_luong` int NOT NULL,
  `ly_do` varchar(255) DEFAULT NULL,
  `chi_tiet_don_hang_id` int DEFAULT NULL,
  `phieu_doi_tra_ma_phieu` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKpmlt7bhxmxjrt42hn4k58e5dv` (`chi_tiet_don_hang_id`),
  KEY `FK9nohql7l5tipp3d399kvd0ocd` (`phieu_doi_tra_ma_phieu`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `chi_tiet_san_pham`
--

DROP TABLE IF EXISTS `chi_tiet_san_pham`;
CREATE TABLE IF NOT EXISTS `chi_tiet_san_pham` (
  `id` int NOT NULL AUTO_INCREMENT,
  `gia_them` double NOT NULL,
  `ton_kho` int NOT NULL,
  `kich_co_ma_kich_co` int DEFAULT NULL,
  `mau_sac_ma_mau` int DEFAULT NULL,
  `san_pham_ma_san_pham` int DEFAULT NULL,
  `hinh_anh` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `san_pham_mau_sac_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKsb0cvg9xn9cr3ka4xlv8wqanu` (`kich_co_ma_kich_co`),
  KEY `FKll32vq9w5rymu5ov751hproab` (`mau_sac_ma_mau`),
  KEY `FKjrg9detcf7a39difkf3grh5mu` (`san_pham_ma_san_pham`),
  KEY `FKl1ebrctjv9g2wl8dfjprw9pbi` (`san_pham_mau_sac_id`)
) ENGINE=InnoDB AUTO_INCREMENT=188 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `chi_tiet_san_pham`
--

INSERT INTO `chi_tiet_san_pham` (`id`, `gia_them`, `ton_kho`, `kich_co_ma_kich_co`, `mau_sac_ma_mau`, `san_pham_ma_san_pham`, `hinh_anh`, `san_pham_mau_sac_id`) VALUES
(1, 20000, 43, 1, 5, 1, 'https://plus.unsplash.com/premium_photo-1727443897287-8789857d26c5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 1),
(2, 0, 46, 2, 5, 1, 'https://plus.unsplash.com/premium_photo-1727443897287-8789857d26c5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 1),
(3, 0, 42, 3, 5, 1, 'https://plus.unsplash.com/premium_photo-1727443897287-8789857d26c5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 1),
(4, 20000, 50, 1, 4, 1, 'https://plus.unsplash.com/premium_photo-1693242804614-5d3955b1fb7b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 2),
(5, 0, 50, 2, 4, 1, 'https://plus.unsplash.com/premium_photo-1693242804614-5d3955b1fb7b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 2),
(6, 0, 47, 3, 4, 1, 'https://plus.unsplash.com/premium_photo-1693242804614-5d3955b1fb7b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 2),
(7, 20000, 49, 1, 3, 1, 'https://plus.unsplash.com/premium_photo-1689629728966-0d248b5aeda2?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 3),
(8, 0, 48, 2, 3, 1, 'https://plus.unsplash.com/premium_photo-1689629728966-0d248b5aeda2?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 3),
(9, 0, 44, 3, 3, 1, 'https://plus.unsplash.com/premium_photo-1689629728966-0d248b5aeda2?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 3),
(10, 15000, 99, 1, 5, 2, 'https://images.unsplash.com/photo-1666358070734-b9d6590278c9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 4),
(11, 0, 50, 2, 5, 2, 'https://images.unsplash.com/photo-1666358070734-b9d6590278c9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 4),
(12, 0, 46, 3, 5, 2, 'https://images.unsplash.com/photo-1666358070734-b9d6590278c9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 4),
(13, 0, 50, 1, 4, 2, 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 5),
(14, 0, 50, 2, 4, 2, 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 5),
(15, 10000, 48, 3, 4, 2, 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 5),
(16, 20000, 50, 1, 3, 2, 'https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 6),
(17, 0, 50, 2, 3, 2, 'https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 6),
(18, 0, 50, 3, 3, 2, 'https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 6),
(19, 20000, 50, 1, 5, 3, 'https://plus.unsplash.com/premium_photo-1740113056510-7f80f27b9165?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 7),
(20, 0, 50, 2, 5, 3, 'https://plus.unsplash.com/premium_photo-1740113056510-7f80f27b9165?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 7),
(21, 0, 50, 3, 5, 3, 'https://plus.unsplash.com/premium_photo-1740113056510-7f80f27b9165?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 7),
(22, 20000, 50, 1, 4, 3, 'https://plus.unsplash.com/premium_photo-1740113056510-7f80f27b9165?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 8),
(23, 0, 50, 2, 4, 3, 'https://plus.unsplash.com/premium_photo-1740113056510-7f80f27b9165?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 8),
(24, 0, 50, 3, 4, 3, 'https://plus.unsplash.com/premium_photo-1740113056510-7f80f27b9165?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 8),
(25, 20000, 50, 1, 3, 3, 'https://images.unsplash.com/photo-1739013592979-f3629ea7c054?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 9),
(26, 0, 50, 2, 3, 3, 'https://images.unsplash.com/photo-1739013592979-f3629ea7c054?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 9),
(27, 15000, 100, 3, 3, 3, 'https://images.unsplash.com/photo-1739013592979-f3629ea7c054?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 9),
(31, 20000, 50, 1, 4, 4, 'https://images.unsplash.com/photo-1590588460172-2e7f65714644?q=80&w=714&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 11),
(32, 0, 50, 2, 4, 4, 'https://images.unsplash.com/photo-1590588460172-2e7f65714644?q=80&w=714&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 11),
(33, 0, 49, 3, 4, 4, 'https://images.unsplash.com/photo-1590588460172-2e7f65714644?q=80&w=714&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 11),
(34, 20000, 50, 1, 3, 4, 'https://plus.unsplash.com/premium_photo-1674327105076-3fb5a725bbc8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 12),
(35, 0, 50, 2, 3, 4, 'https://plus.unsplash.com/premium_photo-1674327105076-3fb5a725bbc8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 12),
(36, 0, 50, 3, 3, 4, 'https://plus.unsplash.com/premium_photo-1674327105076-3fb5a725bbc8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 12),
(37, 20000, 50, 1, 5, 5, 'https://images.unsplash.com/photo-1589038818741-4cc9217ba34a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 13),
(38, 0, 50, 2, 5, 5, 'https://images.unsplash.com/photo-1589038818741-4cc9217ba34a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 13),
(39, 0, 48, 3, 5, 5, 'https://images.unsplash.com/photo-1589038818741-4cc9217ba34a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 13),
(40, 20000, 50, 1, 4, 5, 'https://images.unsplash.com/photo-1589038818741-4cc9217ba34a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 14),
(41, 0, 50, 2, 4, 5, 'https://images.unsplash.com/photo-1589038818741-4cc9217ba34a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 14),
(42, 0, 50, 3, 4, 5, 'https://images.unsplash.com/photo-1589038818741-4cc9217ba34a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 14),
(43, 20000, 50, 1, 3, 5, 'https://images.unsplash.com/photo-1589038818741-4cc9217ba34a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 15),
(44, 0, 50, 2, 3, 5, 'https://images.unsplash.com/photo-1589038818741-4cc9217ba34a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 15),
(45, 0, 50, 3, 3, 5, 'https://images.unsplash.com/photo-1589038818741-4cc9217ba34a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 15),
(55, 20000, 50, 1, 5, 7, 'https://images.unsplash.com/photo-1695918428860-a3bc6a2f1d4b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 19),
(56, 0, 50, 2, 5, 7, 'https://images.unsplash.com/photo-1695918428860-a3bc6a2f1d4b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 19),
(57, 0, 50, 3, 5, 7, 'https://images.unsplash.com/photo-1695918428860-a3bc6a2f1d4b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 19),
(58, 20000, 50, 1, 4, 7, 'https://images.unsplash.com/photo-1695918428860-a3bc6a2f1d4b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 20),
(59, 0, 50, 2, 4, 7, 'https://images.unsplash.com/photo-1695918428860-a3bc6a2f1d4b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 20),
(60, 0, 50, 3, 4, 7, 'https://images.unsplash.com/photo-1695918428860-a3bc6a2f1d4b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 20),
(61, 20000, 50, 1, 3, 7, 'https://images.unsplash.com/photo-1695918428860-a3bc6a2f1d4b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 21),
(62, 0, 50, 2, 3, 7, 'https://images.unsplash.com/photo-1695918428860-a3bc6a2f1d4b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 21),
(63, 0, 50, 3, 3, 7, 'https://images.unsplash.com/photo-1695918428860-a3bc6a2f1d4b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 21),
(64, 20000, 50, 1, 5, 8, 'https://images.unsplash.com/photo-1654432009411-280e499767e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 22),
(65, 0, 50, 2, 5, 8, 'https://images.unsplash.com/photo-1654432009411-280e499767e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 22),
(66, 0, 50, 3, 5, 8, 'https://images.unsplash.com/photo-1654432009411-280e499767e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 22),
(67, 20000, 50, 1, 4, 8, 'https://images.unsplash.com/photo-1654432009411-280e499767e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 23),
(68, 0, 50, 2, 4, 8, 'https://images.unsplash.com/photo-1654432009411-280e499767e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 23),
(69, 0, 50, 3, 4, 8, 'https://images.unsplash.com/photo-1654432009411-280e499767e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 23),
(70, 20000, 50, 1, 3, 8, 'https://images.unsplash.com/photo-1654432009411-280e499767e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 24),
(71, 0, 50, 2, 3, 8, 'https://images.unsplash.com/photo-1654432009411-280e499767e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 24),
(72, 0, 50, 3, 3, 8, 'https://images.unsplash.com/photo-1654432009411-280e499767e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 24),
(73, 20000, 50, 1, 5, 9, 'https://images.unsplash.com/photo-1754167718626-e1dc5d26b4c4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 25),
(74, 0, 25, 2, 5, 9, 'https://images.unsplash.com/photo-1754167718626-e1dc5d26b4c4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 25),
(75, 0, 30, 3, 5, 9, 'https://images.unsplash.com/photo-1754167718626-e1dc5d26b4c4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 25),
(76, 20000, 50, 1, 4, 9, 'https://images.unsplash.com/photo-1712869456131-f20d945004cd?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 26),
(77, 0, 50, 2, 4, 9, 'https://images.unsplash.com/photo-1712869456131-f20d945004cd?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 26),
(78, 0, 50, 3, 4, 9, 'https://images.unsplash.com/photo-1712869456131-f20d945004cd?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 26),
(79, 20000, 50, 1, 3, 9, 'https://images.unsplash.com/photo-1712869456131-f20d945004cd?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 27),
(80, 0, 50, 2, 3, 9, 'https://images.unsplash.com/photo-1712869456131-f20d945004cd?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 27),
(81, 0, 49, 3, 3, 9, 'https://images.unsplash.com/photo-1712869456131-f20d945004cd?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 27),
(82, 20000, 50, 1, 5, 10, 'https://images.unsplash.com/photo-1762342685668-a76f1a57d7d1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 28),
(83, 0, 50, 2, 5, 10, 'https://images.unsplash.com/photo-1762342685668-a76f1a57d7d1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 28),
(84, 0, 49, 3, 5, 10, 'https://images.unsplash.com/photo-1762342685668-a76f1a57d7d1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 28),
(85, 20000, 50, 1, 4, 10, 'https://images.unsplash.com/photo-1762342685668-a76f1a57d7d1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 29),
(86, 0, 50, 2, 4, 10, 'https://images.unsplash.com/photo-1762342685668-a76f1a57d7d1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 29),
(87, 0, 49, 3, 4, 10, 'https://images.unsplash.com/photo-1762342685668-a76f1a57d7d1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 29),
(88, 20000, 50, 1, 3, 10, 'https://images.unsplash.com/photo-1762342685668-a76f1a57d7d1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 30),
(89, 0, 50, 2, 3, 10, 'https://images.unsplash.com/photo-1762342685668-a76f1a57d7d1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 30),
(90, 0, 50, 3, 3, 10, 'https://images.unsplash.com/photo-1762342685668-a76f1a57d7d1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 30),
(128, 15000, 77, 2, 6, 1, 'https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 34),
(133, 0, 20, 1, 4, 13, 'https://images.unsplash.com/photo-1603252109612-24fa03d145c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 39),
(134, 0, 20, 1, 4, 14, 'https://images.unsplash.com/photo-1603252109612-24fa03d145c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 40),
(135, 20000, 0, 2, 5, 13, 'https://images.unsplash.com/photo-1656453260540-268a06c29c73?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 42),
(136, 20000, 0, 2, 5, 14, 'https://images.unsplash.com/photo-1656453260540-268a06c29c73?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 41),
(137, 0, 50, 2, 5, 15, 'https://images.unsplash.com/photo-1656453260540-268a06c29c73?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 43),
(138, 10000, 30, 4, 4, 15, 'https://images.unsplash.com/photo-1719089899263-4f90cdcef301?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 44),
(139, 0, 48, 2, 4, 16, 'https://images.unsplash.com/photo-1719089899263-4f90cdcef301?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 45),
(140, 10000, 17, 3, 5, 16, 'https://images.unsplash.com/photo-1656453260540-268a06c29c73?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 46),
(147, 0, 9, 1, 1, 17, 'https://images.unsplash.com/photo-1694452242667-c7a9e276fc3f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 50),
(148, 10000, 19, 2, 1, 17, 'https://images.unsplash.com/photo-1694452242667-c7a9e276fc3f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 50),
(149, 20000, 2, 3, 1, 17, 'https://images.unsplash.com/photo-1694452242667-c7a9e276fc3f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 50),
(150, 0, 20, 1, 4, 17, 'https://unsplash.com/photos/a-woman-in-a-white-dress-is-walking-down-the-street-Ycj2t5xBKLc', 51),
(151, 10000, 13, 2, 4, 17, 'https://unsplash.com/photos/a-woman-in-a-white-dress-is-walking-down-the-street-Ycj2t5xBKLc', 51),
(152, 0, 0, 2, 6, 17, 'https://images.unsplash.com/photo-1613424935149-c8efd5c41e91?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 52),
(171, 0, 20, 1, 5, 18, 'https://plus.unsplash.com/premium_photo-1668319915382-4b87088b8a94?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 59),
(172, 0, 25, 2, 5, 18, 'https://plus.unsplash.com/premium_photo-1668319915382-4b87088b8a94?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 59),
(173, 0, 28, 3, 5, 18, 'https://plus.unsplash.com/premium_photo-1668319915382-4b87088b8a94?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 59),
(174, 0, 22, 3, 6, 18, 'https://images.unsplash.com/photo-1620636153548-e6185d4440a0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 60),
(175, 20000, 23, 2, 6, 18, 'https://images.unsplash.com/photo-1620636153548-e6185d4440a0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 60),
(176, 0, 24, 4, 6, 18, 'https://images.unsplash.com/photo-1620636153548-e6185d4440a0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 60),
(177, 20000, 50, 1, 5, 6, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 61),
(178, 0, 50, 2, 5, 6, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 61),
(179, 0, 50, 3, 5, 6, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 61),
(180, 20000, 50, 1, 4, 6, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 62),
(181, 0, 50, 2, 4, 6, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 62),
(182, 0, 50, 3, 4, 6, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 62),
(183, 20000, 50, 1, 3, 6, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 63),
(184, 0, 50, 2, 3, 6, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 63),
(185, 0, 50, 3, 3, 6, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 63),
(186, 0, 20, 1, 6, 19, 'https://images.unsplash.com/flagged/photo-1585052201332-b8c0ce30972f?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 64),
(187, 0, 33, 3, 1, 20, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 65);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `danh_gia`
--

DROP TABLE IF EXISTS `danh_gia`;
CREATE TABLE IF NOT EXISTS `danh_gia` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ngay_danh_gia` datetime(6) DEFAULT NULL,
  `so_sao` int NOT NULL,
  `chi_tiet_don_hang_id` int DEFAULT NULL,
  `khach_hang_ma_khach_hang` int DEFAULT NULL,
  `duyet` tinyint(1) DEFAULT NULL,
  `hinh_anh` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `noi_dung` text CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci,
  PRIMARY KEY (`id`),
  KEY `FKr0b5190ffondr6mcg6syddci` (`chi_tiet_don_hang_id`),
  KEY `FKg7gvqnh7amxiogvmtyte7rlr0` (`khach_hang_ma_khach_hang`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `danh_gia_san_pham`
--

DROP TABLE IF EXISTS `danh_gia_san_pham`;
CREATE TABLE IF NOT EXISTS `danh_gia_san_pham` (
  `ma_danh_gia` int NOT NULL AUTO_INCREMENT,
  `binh_luan` varchar(255) DEFAULT NULL,
  `hinh_anh` varchar(255) DEFAULT NULL,
  `ngay_tao` datetime(6) DEFAULT NULL,
  `so_sao` int NOT NULL,
  `chi_tiet_don_hang_id` int DEFAULT NULL,
  `khach_hang_ma_khach_hang` int DEFAULT NULL,
  `san_pham_ma_san_pham` int DEFAULT NULL,
  PRIMARY KEY (`ma_danh_gia`),
  UNIQUE KEY `UKb6eqwr2pm3divjq12bqjfcir0` (`chi_tiet_don_hang_id`),
  KEY `FKshnvreumcgwbyo9vlbxn5frgp` (`khach_hang_ma_khach_hang`),
  KEY `FKcr7eq3ue0uato8cdjk89k0w96` (`san_pham_ma_san_pham`)
) ENGINE=InnoDB AUTO_INCREMENT=5 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Đang đổ dữ liệu cho bảng `danh_gia_san_pham`
--

INSERT INTO `danh_gia_san_pham` (`ma_danh_gia`, `binh_luan`, `hinh_anh`, `ngay_tao`, `so_sao`, `chi_tiet_don_hang_id`, `khach_hang_ma_khach_hang`, `san_pham_ma_san_pham`) VALUES
(1, 'Sản phẩm rất tốt', '/uploads/reviews/img1.jpg', '2025-12-29 12:00:44.702550', 5, 14, 1, 5),
(4, 'Good', '/uploads/returns/8305a591-b05d-4f02-8f8d-0577f2c0921f.jpg', '2025-12-29 12:56:31.913591', 5, 55, 1, 1);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `danh_muc`
--

DROP TABLE IF EXISTS `danh_muc`;
CREATE TABLE IF NOT EXISTS `danh_muc` (
  `ma_danh_muc` int NOT NULL AUTO_INCREMENT,
  `mota` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tendm` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phai` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ten_danh_muc` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `anh` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`ma_danh_muc`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `danh_muc`
--

INSERT INTO `danh_muc` (`ma_danh_muc`, `mota`, `tendm`, `phai`, `ten_danh_muc`, `anh`) VALUES
(1, 'Áo thun basic', 'Áo thun basic', 'Nam', NULL, NULL),
(2, 'Áo kiểu nữ', 'Áo kiểu', 'Nữ', NULL, NULL),
(3, 'Đầm công sở & đi chơi', 'Đầm', 'Nữ', NULL, NULL),
(4, 'Quần short thời trang', 'Quần short', 'Nam', NULL, NULL),
(5, 'Váy ngắn & dài', 'Chân váy', 'Nữ', NULL, NULL),
(7, NULL, 'Áo sơ mi', 'Nam', NULL, NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `dia_chi_giao_hang`
--

DROP TABLE IF EXISTS `dia_chi_giao_hang`;
CREATE TABLE IF NOT EXISTS `dia_chi_giao_hang` (
  `ma_dia_chi` int NOT NULL AUTO_INCREMENT,
  `duong` varchar(255) DEFAULT NULL,
  `huyen` varchar(255) DEFAULT NULL,
  `tinh` varchar(255) DEFAULT NULL,
  `xa` varchar(255) DEFAULT NULL,
  `khach_hang_ma_khach_hang` int DEFAULT NULL,
  PRIMARY KEY (`ma_dia_chi`),
  KEY `FKivofyvuh0c4n1ivhije3arn19` (`khach_hang_ma_khach_hang`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `don_dat_hang`
--

DROP TABLE IF EXISTS `don_dat_hang`;
CREATE TABLE IF NOT EXISTS `don_dat_hang` (
  `ma_don_hang` int NOT NULL AUTO_INCREMENT,
  `ngay_cap_nhat` datetime(6) DEFAULT NULL,
  `ngay_tao` datetime(6) DEFAULT NULL,
  `phi_giao_hang` double NOT NULL,
  `tong_gia` double NOT NULL,
  `tong_so_luong` int NOT NULL,
  `trang_thai` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `khach_hang_ma_khach_hang` int DEFAULT NULL,
  `duong` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `huyen` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tinh` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `xa` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `phuong_thuc_thanh_toan_maptthanh_toan` int DEFAULT NULL,
  `so_dien_thoai_nguoi_nhan` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `ten_nguoi_nhan` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email_nguoi_nhan` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `co_yeu_cau_doi_tra` tinyint(1) NOT NULL,
  `co_thanh_toan` tinyint(1) NOT NULL,
  `ngay_giao` datetime(6) DEFAULT NULL,
  `dia_chi` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ghi_chu` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ngay_dat` datetime(6) DEFAULT NULL,
  `hinh_thuc_thanh_toan` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `so_dien_thoai` int DEFAULT NULL,
  `tong_tien` double DEFAULT NULL,
  `thanh_tien` double DEFAULT NULL,
  `ma_khach_hang` int DEFAULT NULL,
  PRIMARY KEY (`ma_don_hang`),
  KEY `FK5c6dhv7gd4vebr6gri7ynv5ww` (`khach_hang_ma_khach_hang`),
  KEY `FK3igfsdhxetvsruwd7b3nebmi4` (`phuong_thuc_thanh_toan_maptthanh_toan`),
  KEY `FKf7bln56pl28ury2fahld1veyh` (`ma_khach_hang`)
) ENGINE=InnoDB AUTO_INCREMENT=80 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `don_dat_hang`
--

INSERT INTO `don_dat_hang` (`ma_don_hang`, `ngay_cap_nhat`, `ngay_tao`, `phi_giao_hang`, `tong_gia`, `tong_so_luong`, `trang_thai`, `khach_hang_ma_khach_hang`, `duong`, `huyen`, `tinh`, `xa`, `phuong_thuc_thanh_toan_maptthanh_toan`, `so_dien_thoai_nguoi_nhan`, `ten_nguoi_nhan`, `email_nguoi_nhan`, `co_yeu_cau_doi_tra`, `co_thanh_toan`, `ngay_giao`, `dia_chi`, `ghi_chu`, `ngay_dat`, `hinh_thuc_thanh_toan`, `so_dien_thoai`, `tong_tien`, `thanh_tien`, `ma_khach_hang`) VALUES
(1, '2025-12-21 20:36:09.504141', '2025-12-17 03:45:12.638944', 0, 716000, 4, 'CANCELED', NULL, '12 ABC', 'Quan 1', 'TPHCM', 'Phuong 1', 1, '987654321', 'Van', 'van@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 716000, NULL),
(2, '2025-12-20 15:32:23.646219', '2025-12-17 21:51:18.150586', 20000, 179000, 1, 'COMPLETED', NULL, '12A Nguyễn Trãi', 'Quận 5', 'TPHCM', 'Phường 1', 1, '987654321', 'Ngọc Anh Duy', 'abc@gmail.com', 0, 1, '2025-12-20 15:32:23.644835', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(5, '2025-12-20 15:31:35.243061', '2025-12-19 12:23:49.000000', 30000, 0, 0, 'COMPLETED', NULL, '123 Le Loi', 'Quan 1', 'HCM', 'Phuong 1', NULL, '987654321', 'Nguyen Van A', 'a@gmail.com', 0, 1, '2025-12-19 15:46:11.531419', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(6, '2025-12-20 15:32:07.616674', '2025-12-19 12:23:49.000000', 30000, 0, 0, 'COMPLETED', NULL, '123 Le Loi', 'Quan 1', 'HCM', 'Phuong 1', NULL, '987654321', 'Nguyen Van A', 'a@gmail.com', 0, 0, '2025-12-20 15:32:07.616674', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(7, '2025-12-21 18:08:11.022316', '2025-12-21 17:57:05.296675', 30000, 497000, 3, 'DA_HUY', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 1, '987654321', 'Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(8, '2025-12-25 00:38:21.482295', '2025-12-21 18:59:11.827822', 30000, 577000, 3, 'COMPLETED', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 1, '0865006929', 'Anhduy', 'ngocanhduy235@gmail.com', 1, 1, '2025-12-21 20:36:21.081120', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(9, '2025-12-25 00:18:24.419517', '2025-12-21 20:33:44.112096', 30000, 159000, 1, 'COMPLETED', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 1, '0865006929', 'Van', 'ngocanhduy235@gmail.com', 1, 1, '2025-12-21 20:34:53.575159', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(10, '2025-12-22 18:48:32.550626', '2025-12-22 18:48:32.550626', 30000, 348000, 2, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 1, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(11, '2025-12-22 18:49:11.713105', '2025-12-22 18:49:11.713105', 30000, 204000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 1, '0865006929', 'a', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(12, '2025-12-25 12:07:16.192312', '2025-12-24 15:04:16.009162', 30000, 681000, 4, 'DA_XAC_NHAN', 1, '1298 Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 1, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(13, '2025-12-25 16:11:05.538467', '2025-12-24 15:23:03.273358', 30000, 279000, 1, 'HOAN_THANH', 1, '1298 Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 1, '0865006929', 'A', 'ngocanhduy235@gmail.com', 1, 1, '2025-12-25 12:08:49.505634', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(14, '2025-12-25 13:22:23.594687', '2025-12-25 13:22:23.594687', 30000, 159000, 1, 'CHO_XAC_NHAN', 1, '1298 Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 1, '0865006929', 'A', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(15, '2025-12-25 14:54:45.682378', '2025-12-25 14:53:43.952164', 30000, 344400, 3, 'DA_HUY', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 1, '987654321', 'Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(16, '2025-12-28 16:05:33.512047', '2025-12-28 16:05:33.512047', 30000, 627000, 3, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(17, '2025-12-28 16:21:18.500372', '2025-12-28 16:21:18.500372', 30000, 174000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Endy', 'ngocanhduy8@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(18, '2025-12-28 16:22:37.806420', '2025-12-28 16:22:37.806420', 30000, 159000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Endy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(19, '2025-12-28 16:23:22.909705', '2025-12-28 16:23:22.909705', 30000, 159000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Endy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(20, '2025-12-28 16:58:26.455657', '2025-12-28 16:58:26.455657', 30000, 159000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 1, '987654321', 'Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(21, '2025-12-28 17:16:20.935070', '2025-12-28 17:16:20.935070', 30000, 159000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 2, '987654321', 'Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(22, '2025-12-28 17:17:37.367195', '2025-12-28 17:17:37.367195', 30000, 179000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 2, '987654321', 'Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(23, '2025-12-28 17:21:09.485359', '2025-12-28 17:21:09.485359', 30000, 174000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 2, '987654321', 'Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(24, '2025-12-28 17:36:22.359081', '2025-12-28 17:36:22.359081', 30000, 174000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Endy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(25, '2025-12-28 17:36:41.031407', '2025-12-28 17:36:41.031407', 30000, 279000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(26, '2025-12-28 22:53:41.300849', '2025-12-28 22:53:41.300849', 40000, 200000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 3, '987654321', 'esst VNPAY', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(27, '2025-12-28 22:59:29.882832', '2025-12-28 22:59:29.882832', 30000, 179000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 3, '0865006929', 'TestVNPAY', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(28, '2025-12-28 23:08:07.395225', '2025-12-28 23:08:07.395225', 30000, 210000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 3, '0865006929', 'TEstVNPAYY', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(29, '2025-12-28 23:08:54.507532', '2025-12-28 23:08:54.507532', 40000, 199000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 3, '987654321', 'TTTTesst VNPAY', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(30, '2025-12-28 23:10:29.239288', '2025-12-28 23:10:29.239288', 30000, 199000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 3, '0865006929', 'TEstVNPAYYA', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(31, '2025-12-28 23:10:43.177078', '2025-12-28 23:10:43.177078', 40000, 199000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 3, '987654321', 'TTTTesst VNPAY', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(32, '2025-12-28 23:20:58.053968', '2025-12-28 23:20:58.053968', 40000, 179000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 3, '987654321', 'NguyetVann', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(33, '2025-12-28 23:24:35.265322', '2025-12-28 23:24:35.265322', 30000, 179000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 3, '0865006929', 'Vaax', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(34, '2025-12-28 23:32:57.907642', '2025-12-28 23:32:57.907642', 40000, 199000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 3, '987654321', 'NguyetVann', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(35, '2025-12-28 23:44:21.294637', '2025-12-28 23:44:21.294637', 40000, 259000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 3, '987654321', 'NguyetVann', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(36, '2025-12-28 23:49:37.124166', '2025-12-28 23:49:37.124166', 40000, 189000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 3, '987654321', 'NguyetVann', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(37, '2025-12-29 00:01:40.841929', '2025-12-29 00:01:40.841929', 40000, 199000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 3, '987654321', 'NguyetVann', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(38, '2025-12-29 00:05:06.500559', '2025-12-29 00:05:06.500559', 40000, 189000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 3, '987654321', 'NguyetVann', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(39, '2025-12-29 00:08:10.470075', '2025-12-29 00:08:10.470075', 40000, 174000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 3, '987654321', 'NguyetVann', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(40, '2025-12-29 00:12:52.310355', '2025-12-29 00:12:52.310355', 40000, 189000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 3, '987654321', 'NguyetVann', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(41, '2025-12-29 00:28:20.415309', '2025-12-29 00:28:20.415309', 40000, 159000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 3, '987654321', 'NguyetVann', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(42, '2025-12-29 01:18:15.160463', '2025-12-29 01:18:15.160463', 30000, 174000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 3, '0865006929', 'Vaaxmm', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(43, '2025-12-29 01:51:43.613877', '2025-12-29 01:51:43.613877', 30000, 159000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(44, '2025-12-29 01:55:17.817668', '2025-12-29 01:55:17.817668', 30000, 179000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 3, '0865006929', 'ABCV', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(45, '2025-12-29 17:23:41.832667', '2025-12-29 01:59:22.714374', 30000, 174000, 1, 'COMPLETED', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'ABCV', 'ngocanhduy235@gmail.com', 1, 1, '2025-12-29 02:08:37.592218', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(46, '2025-12-29 17:21:27.925984', '2025-12-29 02:05:16.774077', 30000, 318000, 2, 'COMPLETED', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Ca', 'ngocanhduy235@gmail.com', 1, 1, '2025-12-29 02:08:40.687086', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(47, '2025-12-29 17:25:42.857656', '2025-12-29 17:24:27.484838', 30000, 333000, 2, 'COMPLETED', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 1, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 1, 0, '2025-12-29 17:24:43.802546', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(48, '2026-01-05 09:54:55.026121', '2026-01-05 09:53:47.543872', 30000, 318000, 2, 'DA_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(49, '2026-01-05 10:01:41.481566', '2026-01-05 10:01:41.481566', 30000, 174000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(50, '2026-01-05 10:02:17.355059', '2026-01-05 10:02:17.355059', 30000, 174000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'aaaaa', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(51, '2026-01-05 10:03:33.354582', '2026-01-05 10:03:33.354582', 30000, 150000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'aaaaa', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(52, '2026-01-05 10:04:20.679674', '2026-01-05 10:04:20.679674', 30000, 150000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'aaaaaaaaaa', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(53, '2026-01-05 10:05:10.248041', '2026-01-05 10:05:10.248041', 30000, 150000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'aaaaaaaaaa', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(54, '2026-01-05 10:06:54.009068', '2026-01-05 10:06:54.009068', 30000, 179000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'aaaaaaaaaa', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(55, '2026-01-05 10:07:53.328557', '2026-01-05 10:07:53.328557', 30000, 299000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(56, '2026-01-05 10:10:31.465487', '2026-01-05 10:10:31.465487', 40000, 159000, 1, 'CHO_XAC_NHAN', 1, 'Đường 07, Tà Nhiên', 'Đức Trọng', 'Lâm Đồng', 'Tà Năng', 3, '987654321', 'aaaaaa', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(57, '2026-01-05 10:15:05.714230', '2026-01-05 10:15:05.714230', 30000, 159000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(58, '2026-01-05 10:21:15.843755', '2026-01-05 10:21:15.843755', 30000, 159000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(59, '2026-01-05 10:24:55.839298', '2026-01-05 10:24:55.839298', 30000, 189000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(60, '2026-01-05 10:28:45.201482', '2026-01-05 10:28:45.201482', 30000, 174000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(61, '2026-01-05 10:33:24.354729', '2026-01-05 10:31:01.003840', 30000, 410000, 2, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Azc', 'ngocanhduy235@gmail.com', 0, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(62, '2026-01-05 10:35:21.580184', '2026-01-05 10:34:56.596205', 30000, 210000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Testtt', 'ngocanhduy235@gmail.com', 0, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(63, '2026-01-05 10:36:50.739888', '2026-01-05 10:36:06.067126', 30000, 159000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Testttq', 'ngocanhduy235@gmail.com', 0, 0, '2026-01-05 10:36:43.870047', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(64, '2026-01-05 10:42:58.758236', '2026-01-05 10:40:18.859222', 30000, 174000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Testttq', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(65, '2026-01-05 10:53:22.681156', '2026-01-05 10:53:22.681156', 30000, 174000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', NULL, '0865006929', 'Testttq', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(66, '2026-01-05 10:53:35.917270', '2026-01-05 10:53:35.917270', 30000, 159000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'Testttq', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(67, '2026-01-05 10:56:51.787958', '2026-01-05 10:56:51.787958', 30000, 174000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'azx', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(68, '2026-01-05 11:00:29.316358', '2026-01-05 11:00:29.316358', 30000, 159000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'azx', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(69, '2026-01-05 11:03:06.735744', '2026-01-05 11:02:38.501828', 30000, 174000, 1, 'CHO_XAC_NHAN', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'azx', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(70, '2026-01-17 07:36:08.836507', '2026-01-05 11:14:58.054184', 30000, 174000, 1, 'COMPLETED', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'azx', 'ngocanhduy235@gmail.com', 0, 0, '2026-01-17 07:36:08.834510', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(71, '2026-01-05 11:17:46.560053', '2026-01-05 11:17:31.023085', 30000, 179000, 1, 'PROCESSING', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'azx', 'ngocanhduy235@gmail.com', 0, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(72, '2026-01-05 11:28:31.513613', '2026-01-05 11:20:20.747146', 30000, 159000, 1, 'COMPLETED', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'aaa', 'ngocanhduy235@gmail.com', 1, 1, '2026-01-05 11:21:58.960954', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(73, '2026-01-17 07:34:04.985891', '2026-01-17 07:27:24.915339', 30000, 159000, 1, 'DA_HUY', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 1, '0865006929', 'aaa', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(74, '2026-01-17 07:41:42.178231', '2026-01-17 07:35:04.288467', 30000, 174000, 1, 'COMPLETED', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 2, '0865006929', 'aaa', 'ngocanhduy235@gmail.com', 1, 1, '2026-01-17 07:36:20.145494', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(75, '2026-01-17 08:13:30.455784', '2026-01-17 08:12:50.101862', 30000, 299000, 1, 'COMPLETED', 1, '1291Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15', 1, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 1, 0, '2026-01-17 08:13:09.661778', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(76, '2026-01-19 11:22:25.707520', '2026-01-19 11:22:25.707520', 0, 159000, 1, 'CHO_XAC_NHAN', 1, '885/8 Trường chinh', 'Quận Tân Phú', 'Hồ Chí Minh', 'Tây Thạnh', 1, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(77, '2026-01-19 11:26:47.887339', '2026-01-19 11:26:47.887339', 0, 174000, 1, 'CHO_XAC_NHAN', 1, '885/8 Trường chinh', 'Quận Tân Phú', 'Hồ Chí Minh', 'Tây Thạnh', 2, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(78, '2026-01-19 11:47:47.753889', '2026-01-19 11:47:47.753889', 0, 199000, 1, 'CHO_XAC_NHAN', 1, '03 đường 11', 'Huyện Trảng Bom', 'Đồng Nai', 'Thị trấn Trảng Bom', 2, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
(79, '2026-01-19 12:07:26.947629', '2026-01-19 11:50:35.903291', 44000, 174000, 1, 'Chờ xác nhận', 1, '885/8 Trường chinh', 'Huyện Bạch Thông', 'Bắc Kạn', 'Xã Cẩm Giàng', 2, '0865006929', 'Đỗ Ngọc Anh Duy', 'ngocanhduy235@gmail.com', 0, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `gio_hang`
--

DROP TABLE IF EXISTS `gio_hang`;
CREATE TABLE IF NOT EXISTS `gio_hang` (
  `ma_gio_hang` int NOT NULL AUTO_INCREMENT,
  `ma_khach_hang` int DEFAULT NULL,
  `session_key` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `trang_thai` varchar(20) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ACTIVE',
  `ngay_tao` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ngay_cap_nhat` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`ma_gio_hang`),
  UNIQUE KEY `uk_gio_hang_user` (`ma_khach_hang`),
  UNIQUE KEY `uk_gio_hang_session` (`session_key`),
  KEY `idx_gio_hang_user` (`ma_khach_hang`),
  KEY `idx_gio_hang_session` (`session_key`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `gio_hang`
--

INSERT INTO `gio_hang` (`ma_gio_hang`, `ma_khach_hang`, `session_key`, `trang_thai`, `ngay_tao`, `ngay_cap_nhat`) VALUES
(1, 1, NULL, 'ACTIVE', '2025-12-21 15:15:53', '2026-01-19 11:50:15'),
(2, 5, NULL, 'ACTIVE', '2025-12-21 20:32:36', '2025-12-21 20:32:36');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `gio_hang_chi_tiet`
--

DROP TABLE IF EXISTS `gio_hang_chi_tiet`;
CREATE TABLE IF NOT EXISTS `gio_hang_chi_tiet` (
  `ma_gio_hang_ct` int NOT NULL AUTO_INCREMENT,
  `ma_gio_hang` int NOT NULL,
  `so_luong` int NOT NULL,
  `don_gia` double DEFAULT NULL,
  `ngay_tao` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `ngay_cap_nhat` datetime NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `ma_san_pham_chi_tiet` int NOT NULL,
  PRIMARY KEY (`ma_gio_hang_ct`),
  UNIQUE KEY `uk_ghct_cart_ctsp` (`ma_gio_hang`,`ma_san_pham_chi_tiet`),
  UNIQUE KEY `UKnqq8rejox0hva3odldwumwvso` (`ma_gio_hang`,`ma_san_pham_chi_tiet`),
  KEY `fk_ghct_ctsp` (`ma_san_pham_chi_tiet`)
) ENGINE=InnoDB AUTO_INCREMENT=87 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `hoa_don`
--

DROP TABLE IF EXISTS `hoa_don`;
CREATE TABLE IF NOT EXISTS `hoa_don` (
  `ma_hoa_don` int NOT NULL AUTO_INCREMENT,
  `ghi_chu` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ngay_tao` datetime(6) DEFAULT NULL,
  `phi_giao_hang` double NOT NULL,
  `thanh_tien` double NOT NULL,
  `tong_gia` double NOT NULL,
  `trang_thai` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `don_dat_hang_ma_don_hang` int DEFAULT NULL,
  PRIMARY KEY (`ma_hoa_don`),
  KEY `FKdv840fgwqd4qe7beyt9mbe6vl` (`don_dat_hang_ma_don_hang`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `khach_hang`
--

DROP TABLE IF EXISTS `khach_hang`;
CREATE TABLE IF NOT EXISTS `khach_hang` (
  `ma_khach_hang` int NOT NULL AUTO_INCREMENT,
  `email` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ho_ten` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mat_khau` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ngay_cap_nhat` datetime(6) DEFAULT NULL,
  `ngay_tao` datetime(6) DEFAULT NULL,
  `quyen` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `so_dien_thoai` int NOT NULL,
  `duong` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `huyen` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tinh` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `xa` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`ma_khach_hang`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `khach_hang`
--

INSERT INTO `khach_hang` (`ma_khach_hang`, `email`, `ho_ten`, `mat_khau`, `ngay_cap_nhat`, `ngay_tao`, `quyen`, `so_dien_thoai`, `duong`, `huyen`, `tinh`, `xa`) VALUES
(1, 'ngocanhduy235@gmail.com', 'Đỗ Ngọc Anh Duy', '$2a$10$hsnGwEjebxNJ9pp5E8z7GeArG/mN3njvhkwvFnZwSS.s2vKRLelBm', '2025-12-20 16:17:36.349955', '2025-12-09 17:17:32.225231', 'USER', 865006929, '1298 Lê Đức Thọ', 'Quận Gò Vấp ', 'Hồ Chí Minh', 'Phường 15'),
(5, 'admin@gmail.com', 'Anhduy', '$2a$10$N8w08Xf7w6A.gbZavQG8uuxIYqkAR.yxe6/AjMZCK67oHzwy84NhC', '2025-12-18 15:43:56.685293', '2025-12-18 15:43:56.685293', 'ADMIN', 865006929, '123 Lê Lợi', 'Quận 1', 'TP.HCM', 'Phường 1');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `khuyen_mai`
--

DROP TABLE IF EXISTS `khuyen_mai`;
CREATE TABLE IF NOT EXISTS `khuyen_mai` (
  `ma_khuyen_mai` int NOT NULL AUTO_INCREMENT,
  `gia_tri_giam` double NOT NULL,
  `hinh_thuc_giam` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `loai_khuyen_mai` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mo_ta` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ngay_bat_dau` datetime(6) DEFAULT NULL,
  `ngay_ket_thuc` datetime(6) DEFAULT NULL,
  `ten_khuyen_mai` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `trang_thai` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `is_deleted` tinyint(1) NOT NULL,
  PRIMARY KEY (`ma_khuyen_mai`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `khuyen_mai`
--

INSERT INTO `khuyen_mai` (`ma_khuyen_mai`, `gia_tri_giam`, `hinh_thuc_giam`, `loai_khuyen_mai`, `mo_ta`, `ngay_bat_dau`, `ngay_ket_thuc`, `ten_khuyen_mai`, `trang_thai`, `is_deleted`) VALUES
(1, 30, 'PERCENT', 'PRODUCT', 'Giảm 30%', '2025-12-20 00:00:00.000000', '2025-12-31 23:59:00.000000', 'SALE NOEL 2025 (UPDATED)', 'ACTIVE', 1),
(2, 20, 'PERCENT', 'PRODUCT', 'Giảm 20% Noel', '2025-12-20 00:00:00.000000', '2025-12-31 23:59:59.000000', 'SALE NOEL 2025', 'ACTIVE', 0),
(3, 25, 'PERCENT', 'PRODUCT', 'Giảm 25% BLack Friday', '2025-12-21 00:00:00.000000', '2026-01-19 23:59:59.000000', 'SALE BLack Friday', 'ACTIVE', 1),
(4, 20, 'PERCENT', 'PRODUCT', 'Giảm 20% BLack Friday', '2025-12-20 00:00:00.000000', '2026-01-20 23:59:00.000000', 'SALE BLack Friday', 'ACTIVE', 1),
(5, 15, 'PERCENT', 'PRODUCT', 'Giảm Deal Vip', '2025-12-20 00:00:00.000000', '2025-12-31 23:59:59.000000', 'SALE 18/08', 'ACTIVE', 1),
(6, 10, 'PERCENT', 'PRODUCT', 'Sale Sale ', '2025-12-25 18:14:00.000000', '2025-12-31 18:14:00.000000', 'SALE DUY', 'ACTIVE', 0);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `kich_co`
--

DROP TABLE IF EXISTS `kich_co`;
CREATE TABLE IF NOT EXISTS `kich_co` (
  `ma_kich_co` int NOT NULL AUTO_INCREMENT,
  `ten_kich_co` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`ma_kich_co`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `kich_co`
--

INSERT INTO `kich_co` (`ma_kich_co`, `ten_kich_co`) VALUES
(1, 'S'),
(2, 'M'),
(3, 'L'),
(4, 'XL'),
(5, 'XXL');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `mau_sac`
--

DROP TABLE IF EXISTS `mau_sac`;
CREATE TABLE IF NOT EXISTS `mau_sac` (
  `ma_mau` int NOT NULL AUTO_INCREMENT,
  `ten_mau` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ma_bang_mau` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`ma_mau`)
) ENGINE=InnoDB AUTO_INCREMENT=10 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `mau_sac`
--

INSERT INTO `mau_sac` (`ma_mau`, `ten_mau`, `ma_bang_mau`) VALUES
(1, 'Đỏ', '#FF0000'),
(2, 'Vàng', '#FFD600'),
(3, 'Đen', '#000011'),
(4, 'Trắng', '#FFFFFF'),
(5, 'Xanh dương', '#1E88E5'),
(6, 'Hồng', '#EC407A'),
(9, 'Cam', '#FF9900');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `password_reset_token`
--

DROP TABLE IF EXISTS `password_reset_token`;
CREATE TABLE IF NOT EXISTS `password_reset_token` (
  `id` bigint NOT NULL AUTO_INCREMENT,
  `email` varchar(255) DEFAULT NULL,
  `expired_at` datetime(6) DEFAULT NULL,
  `otp` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=2 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `phieu_doi_tra`
--

DROP TABLE IF EXISTS `phieu_doi_tra`;
CREATE TABLE IF NOT EXISTS `phieu_doi_tra` (
  `ma_phieu` int NOT NULL AUTO_INCREMENT,
  `loai` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ly_do` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ngay_tao` datetime(6) DEFAULT NULL,
  `trang_thai` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `don_hang_ma_don_hang` int DEFAULT NULL,
  `phi_doi_tra` double NOT NULL,
  PRIMARY KEY (`ma_phieu`),
  KEY `FK4fhjuwnkt6v1anxdof8lqdqy0` (`don_hang_ma_don_hang`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `phieu_doi_tra`
--

INSERT INTO `phieu_doi_tra` (`ma_phieu`, `loai`, `ly_do`, `ngay_tao`, `trang_thai`, `don_hang_ma_don_hang`, `phi_doi_tra`) VALUES
(12, 'TRA_HANG', NULL, '2025-12-25 00:18:24.413094', 'CHO_XAC_NHAN', 9, 0),
(13, 'TRA_HANG', NULL, '2025-12-25 00:38:21.475347', 'DA_DUYET', 8, 0),
(14, 'DOI_HANG', NULL, '2025-12-25 16:11:05.490178', 'DA_DUYET', 13, 0),
(15, 'DOI_HANG', NULL, '2025-12-29 17:21:27.918995', 'CHO_XAC_NHAN', 46, 0),
(16, 'TRA_HANG', NULL, '2025-12-29 17:23:41.827352', 'DA_HUY', 45, 0),
(17, 'DOI_HANG', NULL, '2025-12-29 17:25:42.852105', 'CHO_XAC_NHAN', 47, 0),
(18, 'DOI_HANG', NULL, '2026-01-05 11:28:31.507677', 'CHO_XAC_NHAN', 72, 0),
(19, 'DOI_HANG', NULL, '2026-01-17 07:41:42.173237', 'CHO_XAC_NHAN', 74, 0),
(20, 'DOI_HANG', NULL, '2026-01-17 08:13:30.452533', 'CHO_XAC_NHAN', 75, 0);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `phuong_thuc_thanh_toan`
--

DROP TABLE IF EXISTS `phuong_thuc_thanh_toan`;
CREATE TABLE IF NOT EXISTS `phuong_thuc_thanh_toan` (
  `maptthanh_toan` int NOT NULL AUTO_INCREMENT,
  `ten_phuong_thuc` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  PRIMARY KEY (`maptthanh_toan`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `phuong_thuc_thanh_toan`
--

INSERT INTO `phuong_thuc_thanh_toan` (`maptthanh_toan`, `ten_phuong_thuc`) VALUES
(1, 'COD'),
(2, 'MoMo'),
(3, 'VNPAY');

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `san_pham`
--

DROP TABLE IF EXISTS `san_pham`;
CREATE TABLE IF NOT EXISTS `san_pham` (
  `ma_san_pham` int NOT NULL AUTO_INCREMENT,
  `gia_goc` float NOT NULL,
  `hinh_anh` varchar(255) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `mo_ta` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `ngay_cap_nhat` datetime(6) DEFAULT NULL,
  `ngay_tao` datetime(6) DEFAULT NULL,
  `tensp` varchar(255) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `danh_muc_ma_danh_muc` int DEFAULT NULL,
  `khuyen_mai_ma_khuyen_mai` int DEFAULT NULL,
  `trong_luong` double NOT NULL,
  `is_deleted` tinyint(1) NOT NULL,
  `is_visible` tinyint(1) NOT NULL,
  PRIMARY KEY (`ma_san_pham`),
  KEY `FKl9ihqkae902hrbg2nupeccapp` (`danh_muc_ma_danh_muc`),
  KEY `FK84fgu3j7u6wc8glpr6640nrav` (`khuyen_mai_ma_khuyen_mai`)
) ENGINE=InnoDB AUTO_INCREMENT=21 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Đang đổ dữ liệu cho bảng `san_pham`
--

INSERT INTO `san_pham` (`ma_san_pham`, `gia_goc`, `hinh_anh`, `mo_ta`, `ngay_cap_nhat`, `ngay_tao`, `tensp`, `danh_muc_ma_danh_muc`, `khuyen_mai_ma_khuyen_mai`, `trong_luong`, `is_deleted`, `is_visible`) VALUES
(1, 159000, 'https://plus.unsplash.com/premium_photo-1693242804614-5d3955b1fb7b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Áo thun cotton trắng basic, thoáng mát.', '2025-12-09 15:45:51.000000', '2025-12-09 15:45:51.000000', 'Áo thun Basic Trắng Nam', 1, 3, 0.3, 0, 1),
(2, 189000, 'https://images.unsplash.com/photo-1571455786673-9d9d6c194f90?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Áo thun form rộng phong cách streetwear.', '2025-12-09 15:45:51.000000', '2025-12-09 15:45:51.000000', 'Áo thun Đen Form Rộng Nam', 1, NULL, 0.35, 0, 1),
(3, 249000, 'https://plus.unsplash.com/premium_photo-1740113056510-7f80f27b9165?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Áo kiểu nữ tay dài, chất voan mỏng nhẹ Hàn Quốc.', '2025-12-22 17:36:39.455449', '2025-12-09 15:45:51.000000', 'Áo kiểu tay dài Hàn Quốc', 2, NULL, 0.25, 1, 1),
(4, 279000, 'https://plus.unsplash.com/premium_photo-1693242804614-5d3955b1fb7b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Áo cổ vuông phong cách tiểu thư Hàn.', '2026-01-01 19:20:49.837382', '2025-12-09 15:45:51.000000', 'Áo kiểu cổ vuông trắng', 2, NULL, 0.22, 1, 1),
(5, 299000, 'https://images.unsplash.com/photo-1589038818741-4cc9217ba34a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Đầm hoa vintage nhẹ nhàng phong cách Hàn.', '2025-12-09 15:45:51.000000', '2025-12-09 15:45:51.000000', 'Đầm hoa vintage nữ', 3, NULL, 0.5, 0, 1),
(6, 369000, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Đầm trắng dự tiệc kiểu dáng sang trọng.', '2026-01-05 11:46:12.593638', '2025-12-09 15:45:51.000000', 'Đầm trắng dự tiệc', 3, NULL, 0.45, 1, 1),
(7, 199000, 'https://images.unsplash.com/photo-1695918428860-a3bc6a2f1d4b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Short kaki dễ phối, phù hợp mọi hoạt động.', '2025-12-09 15:45:51.000000', '2025-12-09 15:45:51.000000', 'Quần short kaki nam', 4, NULL, 0.4, 0, 1),
(8, 229000, 'https://images.unsplash.com/photo-1654432009411-280e499767e7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Short jean nam bền đẹp, màu xanh trẻ trung.', '2025-12-09 15:45:51.000000', '2025-12-09 15:45:51.000000', 'Quần short jean nam xanh', 4, NULL, 0.45, 0, 1),
(9, 199000, 'https://images.unsplash.com/photo-1712869456131-f20d945004cd?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Chân váy tennis nữ phong cách ulzzang.', '2025-12-09 15:45:51.000000', '2025-12-09 15:45:51.000000', 'Chân váy tennis nữ trắng', 5, NULL, 0.28, 0, 1),
(10, 259000, 'https://images.unsplash.com/photo-1762342685668-a76f1a57d7d1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Váy xếp ly dài nhẹ nhàng, nữ tính.', '2025-12-09 15:45:51.000000', '2025-12-09 15:45:51.000000', 'Chân váy xếp ly dài', 5, NULL, 0.32, 0, 1),
(12, 235000, 'https://plus.unsplash.com/premium_photo-1756085509463-59d0110430ba?q=80&w=715&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Cotton 100%', '2025-12-18 17:59:32.722077', '2025-12-18 17:58:37.704875', 'Áo thun nam kaki', 1, NULL, 0.35, 1, 1),
(13, 200000, 'https://images.unsplash.com/photo-1603252109612-24fa03d145c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Phong cách, lịch lãm', '2025-12-19 14:35:21.780939', '2025-12-19 14:34:15.749975', 'Áo sơ mi cổ vuông', 7, NULL, 0.34, 1, 1),
(14, 200000, 'https://images.unsplash.com/photo-1603252109612-24fa03d145c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Phong cách, lịch lãm', '2025-12-19 14:35:20.006706', '2025-12-19 14:34:15.795420', 'Áo sơ mi cổ vuông', 7, NULL, 0.34, 1, 1),
(15, 0, 'https://images.unsplash.com/photo-1621773881532-fe65715b5137?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Thanh lịch', '2025-12-19 14:38:13.743761', '2025-12-19 14:36:41.827725', 'Áo sơ mi cổ vuông', 7, NULL, 0.3, 1, 1),
(16, 200000, 'https://images.unsplash.com/photo-1621773881532-fe65715b5137?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Thanh lịch', '2025-12-19 14:39:08.933402', '2025-12-19 14:39:08.933402', 'Áo sơ mi cổ vuông', 7, NULL, 0.5, 0, 1),
(17, 179000, 'https://images.unsplash.com/photo-1762833656828-a73eafca152f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Váy nữ tôn dáng cho các chị em ', '2025-12-25 00:50:26.372604', '2025-12-22 18:46:34.869560', 'Váy nữ tôn dáng', 3, NULL, 0.3, 0, 1),
(18, 150000, 'https://plus.unsplash.com/premium_photo-1668319915382-4b87088b8a94?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', '', '2026-01-01 19:29:01.098254', '2026-01-01 19:22:46.689853', 'Áo thun cổ vuông', 1, NULL, 0.3, 0, 1),
(19, 200000, 'https://images.unsplash.com/flagged/photo-1585052201332-b8c0ce30972f?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', '', '2026-01-05 11:36:01.934583', '2026-01-05 11:36:01.934583', 'Váy rộng', 5, NULL, 0.3, 0, 1),
(20, 200000, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', '', '2026-01-05 11:46:33.149625', '2026-01-05 11:46:33.149625', 'Đầm trắng dự tiệc', 3, NULL, 0.3, 0, 1);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `san_pham_mau_sac`
--

DROP TABLE IF EXISTS `san_pham_mau_sac`;
CREATE TABLE IF NOT EXISTS `san_pham_mau_sac` (
  `id` int NOT NULL AUTO_INCREMENT,
  `hinh_anh` varchar(255) DEFAULT NULL,
  `mau_sac_ma_mau` int DEFAULT NULL,
  `san_pham_ma_san_pham` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `FKr6sc0ipc5s2qfx4fsibtnfymj` (`mau_sac_ma_mau`),
  KEY `FKif5mn1m98qep9swx2j8g2bmkq` (`san_pham_ma_san_pham`)
) ENGINE=InnoDB AUTO_INCREMENT=66 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

--
-- Đang đổ dữ liệu cho bảng `san_pham_mau_sac`
--

INSERT INTO `san_pham_mau_sac` (`id`, `hinh_anh`, `mau_sac_ma_mau`, `san_pham_ma_san_pham`) VALUES
(1, 'https://images.unsplash.com/photo-1654432008519-d296b718a3cc?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 5, 1),
(2, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 4, 1),
(3, 'https://plus.unsplash.com/premium_photo-1688497831081-836510928186?q=80&w=1974&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 3, 1),
(4, 'https://images.unsplash.com/photo-1666358070734-b9d6590278c9?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 5, 2),
(5, 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 4, 2),
(6, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 3, 2),
(7, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 5, 3),
(8, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 4, 3),
(9, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 3, 3),
(10, 'https://unsplash.com/photos/a-woman-with-blonde-hair-wearing-a-blue-shirt-dress-7itddRdAOZc', 5, 4),
(11, 'https://images.unsplash.com/photo-1590588460172-2e7f65714644?q=80&w=714&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 4, 4),
(12, 'https://plus.unsplash.com/premium_photo-1674327105076-3fb5a725bbc8?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 3, 4),
(13, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 5, 5),
(14, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 4, 5),
(15, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 3, 5),
(19, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 5, 7),
(20, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 4, 7),
(21, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 3, 7),
(22, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 5, 8),
(23, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 4, 8),
(24, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 3, 8),
(25, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 5, 9),
(26, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 4, 9),
(27, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 3, 9),
(28, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 5, 10),
(29, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 4, 10),
(30, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop', 3, 10),
(34, 'https://images.unsplash.com/photo-1622470953794-aa9c70b0fb9d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 6, 1),
(37, 'https://images.unsplash.com/photo-1634849112476-88cb7e60392b?q=80&w=712&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 1, 12),
(38, 'https://plus.unsplash.com/premium_photo-1689327920821-bbeebd80f6ce?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 9, 12),
(39, 'https://images.unsplash.com/photo-1603252109612-24fa03d145c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 4, 13),
(40, 'https://images.unsplash.com/photo-1603252109612-24fa03d145c8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 4, 14),
(41, 'https://images.unsplash.com/photo-1656453260540-268a06c29c73?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 5, 14),
(42, 'https://images.unsplash.com/photo-1656453260540-268a06c29c73?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 5, 13),
(43, 'https://images.unsplash.com/photo-1656453260540-268a06c29c73?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 5, 15),
(44, 'https://images.unsplash.com/photo-1719089899263-4f90cdcef301?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 4, 15),
(45, 'https://images.unsplash.com/photo-1719089899263-4f90cdcef301?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 4, 16),
(46, 'https://images.unsplash.com/photo-1656453260540-268a06c29c73?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 5, 16),
(50, 'https://images.unsplash.com/photo-1694452242667-c7a9e276fc3f?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 1, 17),
(51, 'https://unsplash.com/photos/a-woman-in-a-white-dress-is-walking-down-the-street-Ycj2t5xBKLc', 4, 17),
(52, 'https://images.unsplash.com/photo-1613424935149-c8efd5c41e91?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 6, 17),
(59, 'https://plus.unsplash.com/premium_photo-1668319915382-4b87088b8a94?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 5, 18),
(60, 'https://images.unsplash.com/photo-1620636153548-e6185d4440a0?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 6, 18),
(61, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 5, 6),
(62, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 4, 6),
(63, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 3, 6),
(64, 'https://images.unsplash.com/flagged/photo-1585052201332-b8c0ce30972f?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 6, 19),
(65, 'https://images.unsplash.com/photo-1595347207231-edfd33676bc4?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 1, 20);

-- --------------------------------------------------------

--
-- Cấu trúc bảng cho bảng `san_pham_yeu_thich`
--

DROP TABLE IF EXISTS `san_pham_yeu_thich`;
CREATE TABLE IF NOT EXISTS `san_pham_yeu_thich` (
  `id` int NOT NULL AUTO_INCREMENT,
  `ngay_them` datetime(6) DEFAULT NULL,
  `khach_hang_id` int DEFAULT NULL,
  `san_pham_id` int DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `UKq7ikh78g6o1a6xax82q7vi8m2` (`khach_hang_id`,`san_pham_id`),
  KEY `FKqsxfxu1rxpucxpnvm1a293a5y` (`san_pham_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Các ràng buộc cho các bảng đã đổ
--

--
-- Các ràng buộc cho bảng `binh_luan`
--
ALTER TABLE `binh_luan`
  ADD CONSTRAINT `fk_ctdhid_id` FOREIGN KEY (`chi_tiet_don_hang_id`) REFERENCES `chi_tiet_don_hang` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `fk_khmkh_makhachhang` FOREIGN KEY (`khach_hang_ma_khach_hang`) REFERENCES `khach_hang` (`ma_khach_hang`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Các ràng buộc cho bảng `chi_tiet_doi_tra`
--
ALTER TABLE `chi_tiet_doi_tra`
  ADD CONSTRAINT `fk_chitietdonhang_id` FOREIGN KEY (`chi_tiet_don_hang_id`) REFERENCES `chi_tiet_don_hang` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `fk_pdtmp_maphieu` FOREIGN KEY (`phieu_doi_tra_ma_phieu`) REFERENCES `phieu_doi_tra` (`ma_phieu`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Các ràng buộc cho bảng `chi_tiet_don_hang`
--
ALTER TABLE `chi_tiet_don_hang`
  ADD CONSTRAINT `fk_ctspid_id` FOREIGN KEY (`chi_tiet_san_pham_id`) REFERENCES `chi_tiet_san_pham` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `fk_ddhmdh_imadonhang` FOREIGN KEY (`don_dat_hang_ma_don_hang`) REFERENCES `don_dat_hang` (`ma_don_hang`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Các ràng buộc cho bảng `chi_tiet_phieu_doi_tra`
--
ALTER TABLE `chi_tiet_phieu_doi_tra`
  ADD CONSTRAINT `FK9nohql7l5tipp3d399kvd0ocd` FOREIGN KEY (`phieu_doi_tra_ma_phieu`) REFERENCES `phieu_doi_tra` (`ma_phieu`),
  ADD CONSTRAINT `FKpmlt7bhxmxjrt42hn4k58e5dv` FOREIGN KEY (`chi_tiet_don_hang_id`) REFERENCES `chi_tiet_don_hang` (`id`);

--
-- Các ràng buộc cho bảng `chi_tiet_san_pham`
--
ALTER TABLE `chi_tiet_san_pham`
  ADD CONSTRAINT `fk_kcmkc_makichco` FOREIGN KEY (`kich_co_ma_kich_co`) REFERENCES `kich_co` (`ma_kich_co`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `fk_msmm_mamau` FOREIGN KEY (`mau_sac_ma_mau`) REFERENCES `mau_sac` (`ma_mau`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `fk_spmsid_id` FOREIGN KEY (`san_pham_mau_sac_id`) REFERENCES `san_pham_mau_sac` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `fk_spmsp_masanpham` FOREIGN KEY (`san_pham_ma_san_pham`) REFERENCES `san_pham` (`ma_san_pham`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Các ràng buộc cho bảng `danh_gia`
--
ALTER TABLE `danh_gia`
  ADD CONSTRAINT `fk_chitietdonhangid_id` FOREIGN KEY (`chi_tiet_don_hang_id`) REFERENCES `chi_tiet_don_hang` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `fk_khachhangmakhachhang_makhachhang` FOREIGN KEY (`khach_hang_ma_khach_hang`) REFERENCES `khach_hang` (`ma_khach_hang`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Các ràng buộc cho bảng `danh_gia_san_pham`
--
ALTER TABLE `danh_gia_san_pham`
  ADD CONSTRAINT `fk_chitietdhid_id` FOREIGN KEY (`chi_tiet_don_hang_id`) REFERENCES `chi_tiet_don_hang` (`id`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `fk_khmakhachhang_makhachhang` FOREIGN KEY (`khach_hang_ma_khach_hang`) REFERENCES `khach_hang` (`ma_khach_hang`) ON DELETE RESTRICT ON UPDATE RESTRICT,
  ADD CONSTRAINT `fk_spmasanpham_masanpham` FOREIGN KEY (`san_pham_ma_san_pham`) REFERENCES `san_pham` (`ma_san_pham`) ON DELETE RESTRICT ON UPDATE RESTRICT;

--
-- Các ràng buộc cho bảng `dia_chi_giao_hang`
--
ALTER TABLE `dia_chi_giao_hang`
  ADD CONSTRAINT `FKivofyvuh0c4n1ivhije3arn19` FOREIGN KEY (`khach_hang_ma_khach_hang`) REFERENCES `khach_hang` (`ma_khach_hang`);

--
-- Các ràng buộc cho bảng `don_dat_hang`
--
ALTER TABLE `don_dat_hang`
  ADD CONSTRAINT `FK3igfsdhxetvsruwd7b3nebmi4` FOREIGN KEY (`phuong_thuc_thanh_toan_maptthanh_toan`) REFERENCES `phuong_thuc_thanh_toan` (`maptthanh_toan`),
  ADD CONSTRAINT `FK5c6dhv7gd4vebr6gri7ynv5ww` FOREIGN KEY (`khach_hang_ma_khach_hang`) REFERENCES `khach_hang` (`ma_khach_hang`),
  ADD CONSTRAINT `FKf7bln56pl28ury2fahld1veyh` FOREIGN KEY (`ma_khach_hang`) REFERENCES `khach_hang` (`ma_khach_hang`);

--
-- Các ràng buộc cho bảng `gio_hang`
--
ALTER TABLE `gio_hang`
  ADD CONSTRAINT `fk_gio_hang_khach_hang` FOREIGN KEY (`ma_khach_hang`) REFERENCES `khach_hang` (`ma_khach_hang`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `gio_hang_chi_tiet`
--
ALTER TABLE `gio_hang_chi_tiet`
  ADD CONSTRAINT `fk_ghct_cart` FOREIGN KEY (`ma_gio_hang`) REFERENCES `gio_hang` (`ma_gio_hang`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `fk_ghct_ctsp` FOREIGN KEY (`ma_san_pham_chi_tiet`) REFERENCES `chi_tiet_san_pham` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

--
-- Các ràng buộc cho bảng `hoa_don`
--
ALTER TABLE `hoa_don`
  ADD CONSTRAINT `FKdv840fgwqd4qe7beyt9mbe6vl` FOREIGN KEY (`don_dat_hang_ma_don_hang`) REFERENCES `don_dat_hang` (`ma_don_hang`);

--
-- Các ràng buộc cho bảng `phieu_doi_tra`
--
ALTER TABLE `phieu_doi_tra`
  ADD CONSTRAINT `FK4fhjuwnkt6v1anxdof8lqdqy0` FOREIGN KEY (`don_hang_ma_don_hang`) REFERENCES `don_dat_hang` (`ma_don_hang`);

--
-- Các ràng buộc cho bảng `san_pham`
--
ALTER TABLE `san_pham`
  ADD CONSTRAINT `FK84fgu3j7u6wc8glpr6640nrav` FOREIGN KEY (`khuyen_mai_ma_khuyen_mai`) REFERENCES `khuyen_mai` (`ma_khuyen_mai`),
  ADD CONSTRAINT `FKl9ihqkae902hrbg2nupeccapp` FOREIGN KEY (`danh_muc_ma_danh_muc`) REFERENCES `danh_muc` (`ma_danh_muc`);

--
-- Các ràng buộc cho bảng `san_pham_mau_sac`
--
ALTER TABLE `san_pham_mau_sac`
  ADD CONSTRAINT `FKif5mn1m98qep9swx2j8g2bmkq` FOREIGN KEY (`san_pham_ma_san_pham`) REFERENCES `san_pham` (`ma_san_pham`),
  ADD CONSTRAINT `FKr6sc0ipc5s2qfx4fsibtnfymj` FOREIGN KEY (`mau_sac_ma_mau`) REFERENCES `mau_sac` (`ma_mau`);

--
-- Các ràng buộc cho bảng `san_pham_yeu_thich`
--
ALTER TABLE `san_pham_yeu_thich`
  ADD CONSTRAINT `FKbol2nmdndw36avevs18gmfydf` FOREIGN KEY (`khach_hang_id`) REFERENCES `khach_hang` (`ma_khach_hang`),
  ADD CONSTRAINT `FKqsxfxu1rxpucxpnvm1a293a5y` FOREIGN KEY (`san_pham_id`) REFERENCES `san_pham` (`ma_san_pham`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
