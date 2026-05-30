# SỔ TAY QUÁN QUEN — Readme
**MSSV:** 52400011 · 52400145 · 52400150

---

Ứng dụng web SPA quản lý địa điểm ăn uống cá nhân.
*Chạy hoàn toàn phía client — không cần backend hay database.*

## [1] YÊU CẦU HỆ THỐNG

Phần mềm cần cài sẵn:
* **Node.js**: Phiên bản 18.x trở lên ([https://nodejs.org](https://nodejs.org))
* **npm**: Phiên bản 9.x trở lên (được cài kèm theo Node.js)

Kiểm tra phiên bản hiện tại bằng lệnh:
```bash
node -v
npm -v
```

## [2] CÁCH CHẠY DỰ ÁN (3 BƯỚC)

**Bước 1:** Mở Terminal (Mac) hoặc Command Prompt (Windows). Di chuyển vào thư mục `source` chứa mã nguồn:
```bash
cd source
```

**Bước 2:** Cài đặt các thư viện cần thiết. *(Chỉ cần thực hiện một lần duy nhất)*:
```bash
npm install
```

**Bước 3:** Khởi động máy chủ phát triển:
```bash
npm run dev
```

=> Mở trình duyệt và truy cập: [http://localhost:3000](http://localhost:3000) *(Hoặc địa chỉ hiện ra trong Terminal)*.

## [3] TÀI KHOẢN & XÁC THỰC (DÀNH CHO CHẤM ĐIỂM)

### A. TÀI KHOẢN DEMO CÓ SẴN 
*(Dùng ngay, không cần đăng ký)*
* **Username:** `demo`
* **Password:** `Demo@123`
* **Email:** `demo@quanquen.web`

### B. MÃ XÁC THỰC OTP 
*(Cho chức năng Đăng Ký / Quên Mật Khẩu)*

Hệ thống giả lập gửi OTP qua email. Để tiện cho việc kiểm tra, nhóm đã thiết lập sẵn **MÃ OTP MẶC ĐỊNH**:
> **OTP = 123456**

### C. YÊU CẦU MẬT KHẨU 
*(Khi đăng ký hoặc đổi mật khẩu)*
* Tối thiểu 8 ký tự.
* Ít nhất 1 chữ hoa (A-Z).
* Ít nhất 1 chữ thường (a-z).
* Ít nhất 1 chữ số (0-9).
* Ít nhất 1 ký tự đặc biệt (`!@#$%^&*...`).
* *Ví dụ hợp lệ:* `Demo@123`

## [4] CẤU TRÚC THƯ MỤC SOURCE

```text
src/
├── pages/          7 trang: Home, Diary, Stats, Login, Register, ForgotPassword, User
├── components/     UI atoms, layout, cards, modals, stats
├── hooks/          useShopData (CRUD), useFilter, useImageUpload
├── contexts/       ThemeContext, LanguageContext, NotificationContext
├── services/       authService (xác thực, localStorage)
├── utils/          validation, rating, storage, translateArea
├── types/          TypeScript interfaces (User, Shop, Review)
└── lib/            i18n translations (VI/EN), cn utility
```

## [5] CÔNG NGHỆ SỬ DỤNG

* **React 19 + TypeScript 5**
* **Vite 6** (Build tool)
* **TailwindCSS 4** (Styling)
* **React Router 7** (Routing)
* **Recharts** (Biểu đồ thống kê)
* **Lucide React** (Icon)

## [6] LƯU Ý QUAN TRỌNG

* Dữ liệu lưu trên **localStorage** của trình duyệt. Mỗi tài khoản có dữ liệu riêng biệt.
* Khi chạy lần đầu, hệ thống tự động tạo tài khoản `demo` và dữ liệu mẫu để trải nghiệm ngay.
* Hỗ trợ: Đa ngôn ngữ (VI/EN) + Chế độ Sáng/Tối + Phản hồi di động (Responsive).
