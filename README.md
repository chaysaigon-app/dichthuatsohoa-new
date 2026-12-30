# Website Dịch Thuật Số Hóa (Bản Tinh Gọn Chuẩn Vercel)

## 1. Sửa số điện thoại (Zalo) và Email
Mở file `config.js` ở thư mục gốc và sửa 3 dòng đầu:
- `phoneDisplay`: Số hiển thị trên web (VD: `"0909.108.890"`)
- `zaloNumber`: Số Zalo viết liền chỉ gồm chữ số (VD: `"0909108890"`)
- `email`: Email nhận tài liệu (VD: `"sohoavn@gmail.com"`)

## 2. Upload GitHub & Deploy Vercel
1. Giải nén file ZIP và mở thư mục bên trong.
2. Upload toàn bộ file (`index.html`, `config.js`, `vercel.json`, thư mục `assets/`...) vào thư mục gốc của repo GitHub.
3. Vào Vercel → Add New Project → Import repo GitHub → bấm Deploy.
4. Vào Settings → Domains trên Vercel để gắn tên miền `www.dichthuatsohoa.com`.
