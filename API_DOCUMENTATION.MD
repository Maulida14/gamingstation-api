# Dokumentasi API Gaming Station

Dokumentasi ini menjelaskan endpoint API berdasarkan implementasi Controller dan Service yang telah dibuat.

**Base URL:** `http://localhost:5000/api`

---

## 1. Authentication

### Login
Memverifikasi email dan password menggunakan Stored Procedure `LoginUser`.
* **URL:** `/auth/login`
* **Method:** `POST`
* **Service Call:** `authService.login(email, password)`
* **Body (JSON):**
  ```json
  {
      "email": "user@example.com",
      "password": "password123"
  }
````

-----

## 2. User Management

Semua endpoint di bawah ini memerlukan Token (kecuali Add User).

### Register User Baru

Menambahkan user ke database dengan 5 parameter utama.

  * **URL:** `/user`
  * **Method:** `POST`
  * **Service Call:** `userService.addUser({...})`
  * **Body (JSON):**
    ```json
    {
        "name": "Dina",
        "email": "dina24@gmail.com",
        "phone_number": "081257890954",
        "role": "user",
        "password": "dina123"
    }
    ```

### Riwayat Reservasi User

Melihat history reservasi berdasarkan ID User.

  * **URL:** `/user/:user_id/history`
  * **Method:** `GET`
  * **Service Call:** `userService.getUserHistory(user_id)`

### Total Pembayaran User (Lunas)

Mengambil total nominal yang sudah dibayar user (Return: `total`).

  * **URL:** `/user/:user_id/total-payment`
  * **Method:** `GET`
  * **Service Call:** `userService.getTotalPayment(user_id)`

### Total Pembayaran Pending (Belum Lunas)

Mengambil total nominal yang statusnya belum lunas.

  * **URL:** `/user/:user_id/pending-payment`
  * **Method:** `GET`
  * **Service Call:** `userService.getPendingPayment(user_id)`

-----

## 3\. Reservation (Reservasi)

### Buat Reservasi Baru

Menyimpan data reservasi.

  * **URL:** `/reservation`
  * **Method:** `POST`
  * **Service Call:** `reservationService.addReservation({...})`
  * **Body (JSON):**
    ```json
    {
        "user_id": 6,
        "station_id": 13,
        "date": "2025-11-14",
        "start_time": "13:00:00",
        "end_time": "15:00:00",
        "payment_method": "Transfer"
    }
    ```

### Batalkan Reservasi

Membatalkan reservasi yang ada.

  * **URL:** `/reservation/cancel`
  * **Method:** `POST`
  * **Service Call:** `reservationService.cancelReservation(reservation_id)`
  * **Body (JSON):**
    ```json
    {
        "reservation_id": 10
    }
    ```

### Proses Reservasi (Admin)

Admin menyetujui atau menolak reservasi.

  * **URL:** `/reservation/:reservation_id/process`
  * **Method:** `POST`
  * **Service Call:** `reservationService.processReservation(schedule_id, reservation_id, action)`
  * **Params:** `reservation_id` (di URL)
  * **Body (JSON):**
    ```json
    {
        "schedule_id": 4,
        "action": "Approve"
    }
    ```
    *(Action values: "Approve" | "Reject")*

### Lihat Reservasi Pending (Admin)

Melihat daftar reservasi yang butuh persetujuan.

  * **URL:** `/reservation/pending`
  * **Method:** `GET`
  * **Service Call:** `reservationService.getPendingReservations()`

### Lihat Detail Reservasi (Admin)

Melihat detail lengkap reservasi.

  * **URL:** `/reservation/details`
  * **Method:** `GET`
  * **Service Call:** `reservationService.getReservationDetails()`

-----

## 4\. Station (PC/Unit)

### Lihat Semua Station

Menampilkan daftar seluruh station yang terdaftar di sistem.

  * **URL:** `/stations`
  * **Method:** `GET`
  * **Service Call:** `stationService.getAllStations()`

### Lihat Station Available (Umum)

Menampilkan station yang statusnya 'Available' saat ini.

  * **URL:** `/stations/available`
  * **Method:** `GET`
  * **Service Call:** `stationService.getAvailableStations()`

### Cari Station Available by Time

Mencari station kosong pada slot waktu tertentu.

  * **URL:** `/stations/available-by-time`
  * **Method:** `GET`
  * **Service Call:** `stationService.getStationsByDateTime(date, start, end)`
  * **Query Params:**
      * `date` (YYYY-MM-DD)
      * `start_time` (HH:mm:ss)
      * `end_time` (HH:mm:ss)
  * **Contoh:** `/stations/available-by-time?date=2025-11-14&start_time=13:00:00&end_time=15:00:00`

### Update Status Station (Admin)

Mengubah status fisik station (misal: Maintenance).

  * **URL:** `/stations/:station_id/status`
  * **Method:** `PUT`
  * **Service Call:** `stationService.updateStationStatus(station_id, status)`
  * **Body (JSON):**
    ```json
    {
        "status": "Maintenance"
    }
    ```

### Station Overview (Admin)

Ringkasan kondisi station (total, available, maintenance).

  * **URL:** `/stations/overview`
  * **Method:** `GET`
  * **Service Call:** `stationService.getStationOverview()`

-----

## 5\. Income (Pendapatan - Admin)

### Pendapatan Harian

Total pendapatan pada tanggal spesifik.

  * **URL:** `/income/daily`
  * **Method:** `GET`
  * **Service Call:** `incomeService.getDailyIncome(date)`
  * **Query Params:** `date` (Contoh: `?date=2025-11-14`)

### Ringkasan Pendapatan

Mendapatkan summary pendapatan harian (list).

  * **URL:** `/income/daily-summary`
  * **Method:** `GET`
  * **Service Call:** `incomeService.getIncomeSummary()`

### Total Pendapatan Keseluruhan

Total uang yang masuk dari awal sampai sekarang.

  * **URL:** `/income/total`
  * **Method:** `GET`
  * **Service Call:** `incomeService.getTotalIncome()`

-----

## 6\. Schedule (Jadwal)

### Lihat Semua Jadwal

Menampilkan referensi jadwal operasional/booking.

  * **URL:** `/schedules`
  * **Method:** `GET`
  * **Service Call:** `scheduleService.getAllSchedules()`
