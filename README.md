# Sổ chi tiêu

Web app ghi thu chi cá nhân, dùng trên điện thoại và máy tính. Đăng nhập và đồng bộ qua Firebase, ghi được khi mất mạng.

**Kho này công khai: không đưa file sao lưu hay CSV chi tiêu lên đây.** Số liệu nằm trong Firestore, chỉ tài khoản của chủ sổ đọc được.

## Cài đặt

1. Firebase: bật Authentication (Email/Password), thêm một người dùng, tạo Firestore ở chế độ Production.
2. Dán nội dung `firestore.rules` vào Firestore > Rules rồi Publish.
3. Điền cấu hình web app vào `firebase-config.js` (`apiKey`, `authDomain`, `projectId`, `appId`).
4. GitHub: Settings > Pages > Deploy from a branch > `main`, `/ (root)`.

## Tệp

- `index.html`: toàn bộ giao diện và xử lý.
- `sw.js`: lưu app vào máy để mở khi mất mạng. Khi thêm tệp mới, cập nhật danh sách ở đầu tệp.
- `lib/`: Firebase JS SDK (Apache-2.0). `font/`: Be Vietnam Pro (OFL). Biểu tượng: Lucide (ISC).
