-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Хост: MySQL-8.0
-- Время создания: Мар 11 2026 г., 22:46
-- Версия сервера: 8.0.35
-- Версия PHP: 8.1.28

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- База данных: `car-log`
--

-- --------------------------------------------------------

--
-- Структура таблицы `cars`
--

CREATE TABLE `cars` (
  `id` bigint NOT NULL,
  `brand` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `current_mileage` double NOT NULL,
  `initial_mileage` double NOT NULL,
  `is_active` bit(1) NOT NULL,
  `license_plate` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `model` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `name` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `year` int DEFAULT NULL,
  `user_id` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `cars`
--

INSERT INTO `cars` (`id`, `brand`, `current_mileage`, `initial_mileage`, `is_active`, `license_plate`, `model`, `name`, `year`, `user_id`) VALUES
(1, 'Lada', 73000, 0, b'1', '12345', 'Vesta', 'Lada Vesta', 2010, 1),
(2, 'BMW', 100, 100, b'1', '123456', 'X5', 'Мой BMW', 2021, 1);

-- --------------------------------------------------------

--
-- Структура таблицы `insurances`
--

CREATE TABLE `insurances` (
  `id` bigint NOT NULL,
  `company` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `cost` double NOT NULL,
  `end_date` date NOT NULL,
  `notes` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `policy_number` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `start_date` date NOT NULL,
  `type` enum('CASCO','OSAGO') COLLATE utf8mb4_general_ci NOT NULL,
  `car_id` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `insurances`
--

INSERT INTO `insurances` (`id`, `company`, `cost`, `end_date`, `notes`, `policy_number`, `start_date`, `type`, `car_id`) VALUES
(1, '', 1000, '2026-09-22', '', '12345', '2026-03-11', 'OSAGO', 1),
(2, '', 1000, '2026-01-31', '', '123455', '2025-12-01', 'OSAGO', 1);

-- --------------------------------------------------------

--
-- Структура таблицы `maintenances`
--

CREATE TABLE `maintenances` (
  `id` bigint NOT NULL,
  `cost` double NOT NULL,
  `date` date NOT NULL,
  `description` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `mileage` double NOT NULL,
  `notes` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `service_center` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `type` enum('INSPECTION','OIL_CHANGE','OTHER','REPAIR','TIRE_CHANGE','WASH') COLLATE utf8mb4_general_ci NOT NULL,
  `car_id` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `maintenances`
--

INSERT INTO `maintenances` (`id`, `cost`, `date`, `description`, `mileage`, `notes`, `service_center`, `type`, `car_id`) VALUES
(1, 2000, '2026-03-11', 'Замена масла', 73000, '', '', 'OIL_CHANGE', 1);

-- --------------------------------------------------------

--
-- Структура таблицы `refuels`
--

CREATE TABLE `refuels` (
  `id` bigint NOT NULL,
  `date` datetime(6) NOT NULL,
  `gas_station` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `is_full_tank` bit(1) DEFAULT NULL,
  `liters` double NOT NULL,
  `mileage` double NOT NULL,
  `notes` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `price_per_liter` double NOT NULL,
  `total_cost` double NOT NULL,
  `car_id` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `refuels`
--

INSERT INTO `refuels` (`id`, `date`, `gas_station`, `is_full_tank`, `liters`, `mileage`, `notes`, `price_per_liter`, `total_cost`, `car_id`) VALUES
(1, '2026-03-11 04:54:00.000000', '', b'0', 10, 10, '', 66, 660, 1);

-- --------------------------------------------------------

--
-- Структура таблицы `reminders`
--

CREATE TABLE `reminders` (
  `id` bigint NOT NULL,
  `is_active` bit(1) NOT NULL,
  `notes` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `reminder_date` date DEFAULT NULL,
  `reminder_mileage` double DEFAULT NULL,
  `reminder_type` enum('BY_DATE','BY_MILEAGE') COLLATE utf8mb4_general_ci DEFAULT NULL,
  `title` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `car_id` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

-- --------------------------------------------------------

--
-- Структура таблицы `taxes`
--

CREATE TABLE `taxes` (
  `id` bigint NOT NULL,
  `amount` double NOT NULL,
  `notes` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `payment_date` date NOT NULL,
  `year` int NOT NULL,
  `car_id` bigint NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `taxes`
--

INSERT INTO `taxes` (`id`, `amount`, `notes`, `payment_date`, `year`, `car_id`) VALUES
(1, 1000, '', '2026-03-11', 2026, 1);

-- --------------------------------------------------------

--
-- Структура таблицы `users`
--

CREATE TABLE `users` (
  `id` bigint NOT NULL,
  `name` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `password` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL,
  `username` varchar(255) COLLATE utf8mb4_general_ci DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Дамп данных таблицы `users`
--

INSERT INTO `users` (`id`, `name`, `password`, `username`) VALUES
(1, 'Никита', '$2a$10$S9S.C.ONM/ahellYToE.IOsyAkOqLtDhVWIZVCqBj27458cr1HRja', 'user');

--
-- Индексы сохранённых таблиц
--

--
-- Индексы таблицы `cars`
--
ALTER TABLE `cars`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `UKdbc9idlyetvssufb2vxicvb87` (`license_plate`),
  ADD KEY `FKqw4c8e6nqrvy3ti1xj8w8wyc9` (`user_id`);

--
-- Индексы таблицы `insurances`
--
ALTER TABLE `insurances`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK88cv4aqm37trmqt1wc4je7ewm` (`car_id`);

--
-- Индексы таблицы `maintenances`
--
ALTER TABLE `maintenances`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK9x8ivm1hdgl1dcalg0wt7joeg` (`car_id`);

--
-- Индексы таблицы `refuels`
--
ALTER TABLE `refuels`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKc68i4kun2nvjlb9x4p1ism8ph` (`car_id`);

--
-- Индексы таблицы `reminders`
--
ALTER TABLE `reminders`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FK3cgwat0m9anf3nm6s4qb0cn5g` (`car_id`);

--
-- Индексы таблицы `taxes`
--
ALTER TABLE `taxes`
  ADD PRIMARY KEY (`id`),
  ADD KEY `FKnhtg93fk1drhg54qsy3mtklb0` (`car_id`);

--
-- Индексы таблицы `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT для сохранённых таблиц
--

--
-- AUTO_INCREMENT для таблицы `cars`
--
ALTER TABLE `cars`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT для таблицы `insurances`
--
ALTER TABLE `insurances`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT для таблицы `maintenances`
--
ALTER TABLE `maintenances`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT для таблицы `refuels`
--
ALTER TABLE `refuels`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT для таблицы `reminders`
--
ALTER TABLE `reminders`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT для таблицы `taxes`
--
ALTER TABLE `taxes`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT для таблицы `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Ограничения внешнего ключа сохраненных таблиц
--

--
-- Ограничения внешнего ключа таблицы `cars`
--
ALTER TABLE `cars`
  ADD CONSTRAINT `FKqw4c8e6nqrvy3ti1xj8w8wyc9` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`);

--
-- Ограничения внешнего ключа таблицы `insurances`
--
ALTER TABLE `insurances`
  ADD CONSTRAINT `FK88cv4aqm37trmqt1wc4je7ewm` FOREIGN KEY (`car_id`) REFERENCES `cars` (`id`);

--
-- Ограничения внешнего ключа таблицы `maintenances`
--
ALTER TABLE `maintenances`
  ADD CONSTRAINT `FK9x8ivm1hdgl1dcalg0wt7joeg` FOREIGN KEY (`car_id`) REFERENCES `cars` (`id`);

--
-- Ограничения внешнего ключа таблицы `refuels`
--
ALTER TABLE `refuels`
  ADD CONSTRAINT `FKc68i4kun2nvjlb9x4p1ism8ph` FOREIGN KEY (`car_id`) REFERENCES `cars` (`id`);

--
-- Ограничения внешнего ключа таблицы `reminders`
--
ALTER TABLE `reminders`
  ADD CONSTRAINT `FK3cgwat0m9anf3nm6s4qb0cn5g` FOREIGN KEY (`car_id`) REFERENCES `cars` (`id`);

--
-- Ограничения внешнего ключа таблицы `taxes`
--
ALTER TABLE `taxes`
  ADD CONSTRAINT `FKnhtg93fk1drhg54qsy3mtklb0` FOREIGN KEY (`car_id`) REFERENCES `cars` (`id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
