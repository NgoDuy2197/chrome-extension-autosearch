# 🐛 Hướng dẫn Debug Extension

## 📋 Cách xem Console Log

### 1. Xem log của Content Script (trang web)
1. **Mở trang web** bất kỳ (ví dụ: google.com)
2. **Nhấn F12** hoặc **Ctrl+Shift+I** để mở Developer Tools
3. **Chọn tab "Console"**
4. **Bôi đen văn bản** trên trang web
5. **Xem các log** bắt đầu bằng `🔍 Auto Search:`

### 2. Xem log của Background Script
1. **Mở Chrome** → `chrome://extensions/`
2. **Tìm extension "Auto Image Search"**
3. **Click vào "Service Worker"** (màu xanh)
4. **Console sẽ mở** với log của background script

### 3. Xem log của Popup
1. **Click vào icon extension** trên thanh công cụ
2. **Nhấn F12** trong popup
3. **Chọn tab "Console"**

## 🔍 Các log quan trọng cần kiểm tra

### Content Script Logs:
- `🔍 Auto Search: Mouse up event triggered` - Sự kiện chọn text
- `🔍 Auto Search: Selected text: [text]` - Text được chọn
- `🔍 Auto Search: Creating search icon...` - Tạo icon
- `🔍 Auto Search: Icon added to page` - Icon đã thêm vào trang
- `🔍 Auto Search: Icon clicked!` - Icon được click
- `🔍 Auto Search: Creating popup for URL: [url]` - Tạo popup

### Background Script Logs:
- `🔍 Auto Search: Extension installed/updated` - Extension khởi tạo
- `🔍 Auto Search: Context menu created` - Menu chuột phải
- `🔍 Auto Search: Received message: [message]` - Nhận message

## 🚨 Các vấn đề thường gặp

### 1. Không thấy log nào
- **Kiểm tra:** Extension đã được load chưa?
- **Giải pháp:** Reload extension trong `chrome://extensions/`

### 2. Không thấy icon xuất hiện
- **Kiểm tra:** Log "Mouse up event triggered" có xuất hiện không?
- **Giải pháp:** Kiểm tra content script có chạy không

### 3. Icon xuất hiện nhưng không click được
- **Kiểm tra:** Log "Icon clicked!" có xuất hiện không?
- **Giải pháp:** Kiểm tra z-index và CSS

### 4. Popup không hiện
- **Kiểm tra:** Log "Creating popup" có xuất hiện không?
- **Giải pháp:** Kiểm tra iframe có bị chặn không

## 🛠️ Cách test từng bước

### Bước 1: Test Content Script
1. Mở trang web bất kỳ
2. Mở Console (F12)
3. Bôi đen văn bản
4. Kiểm tra log xuất hiện

### Bước 2: Test Icon
1. Bôi đen văn bản
2. Kiểm tra icon xuất hiện ở góc phải dưới
3. Click vào icon
4. Kiểm tra log "Icon clicked!"

### Bước 3: Test Popup
1. Click icon
2. Kiểm tra popup 512x512 xuất hiện
3. Kiểm tra iframe load Google Images

## 📝 Ghi chú debug

Nếu gặp vấn đề, hãy copy các log này và gửi cho tôi:
```
🔍 Auto Search: [các log xuất hiện]
```

Điều này sẽ giúp tôi xác định chính xác vấn đề ở đâu! 