# Auto Image Search - Chrome Extension

## 🎯 Tính năng chính

Chrome Extension tự động tìm kiếm hình ảnh từ văn bản được chọn trên trang web.

### Cách sử dụng:

1. **Bôi đen văn bản** trên bất kỳ trang web nào
2. **Icon tìm kiếm sẽ xuất hiện** ở cuối đoạn văn bản được chọn
3. **Click vào icon** để tự động mở 2 tab: Google Images + YouTube

### Ví dụ:
- Chọn từ "Zelda" → Kết quả: `https://www.google.com/search?tbm=isch&q=Zelda+gameplay`

## ⚙️ Cấu hình

### Popup Settings:
- **Từ khóa đệm**: Thêm từ khóa vào kết quả tìm kiếm (mặc định: "gameplay")
- **Ngôn ngữ**: Chọn ngôn ngữ hiển thị (Tiếng Việt/English)

### Context Menu:
- Click chuột phải vào văn bản đã chọn → "Tìm kiếm hình ảnh cho..."

## 📁 Cấu trúc file

```
auto_search/
├── manifest.json          # Cấu hình extension
├── background.js          # Service worker
├── content.js            # Content script
├── popup.html            # Giao diện popup
├── popup.js              # Logic popup

├── _locales/             # Đa ngôn ngữ
│   ├── vi/messages.json  # Tiếng Việt
│   └── en/messages.json  # Tiếng Anh
├── icons/                # Icon extension
│   ├── icon16.png
│   ├── icon32.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## 🚀 Cài đặt

1. Mở Chrome và truy cập `chrome://extensions/`
2. Bật "Developer mode" (góc phải trên)
3. Click "Load unpacked"
4. Chọn thư mục `auto_search`
5. Extension sẽ xuất hiện trên thanh công cụ

## 🔧 Permissions

- `activeTab`: Truy cập tab hiện tại
- `scripting`: Thực thi script trên trang web
- `storage`: Lưu cấu hình người dùng
- `contextMenus`: Tạo menu chuột phải
- `windows`: Tạo popup window

## 🎨 Tính năng

- ✅ Tìm kiếm hình ảnh từ văn bản được chọn
- ✅ Icon tìm kiếm xuất hiện khi bôi đen văn bản
- ✅ Tự động mở 2 tab: Google Images + YouTube
- ✅ Fallback tự động mở tab mới nếu iframe bị chặn
- ✅ Cấu hình từ khóa đệm
- ✅ Hỗ trợ đa ngôn ngữ (Vi/En)
- ✅ Context menu
- ✅ Lưu cấu hình tự động
- ✅ Giao diện đẹp mắt

## 📝 Lưu ý

- Extension sử dụng Manifest V3
- Tương thích với Chrome 88+
- Kết quả tìm kiếm mở trong tab mới
- Cấu hình được đồng bộ qua Chrome Sync

## 🐛 Troubleshooting

Nếu extension không hoạt động:
1. Kiểm tra console trong Developer Tools
2. Reload extension trong `chrome://extensions/`
3. Kiểm tra permissions đã được cấp

## 📄 License

MIT License - Tự do sử dụng và chỉnh sửa 