// Popup JavaScript
document.addEventListener('DOMContentLoaded', function() {
  const keywordInput = document.getElementById('keyword');
  const languageSelect = document.getElementById('language');
  const saveBtn = document.getElementById('saveBtn');
  
  // Load cấu hình đã lưu
  loadSettings();
  
  // Xử lý sự kiện lưu cấu hình
  saveBtn.addEventListener('click', saveSettings);
  
  // Xử lý sự kiện thay đổi ngôn ngữ
  languageSelect.addEventListener('change', function() {
    updateLanguage(this.value);
  });
  
  // Load cấu hình từ storage
  function loadSettings() {
    chrome.storage.sync.get(['keyword', 'language'], function(result) {
      keywordInput.value = result.keyword || 'gameplay';
      languageSelect.value = result.language || 'vi';
      updateLanguage(result.language || 'vi');
    });
  }
  
  // Lưu cấu hình vào storage
  function saveSettings() {
    const keyword = keywordInput.value.trim();
    const language = languageSelect.value;
    
    chrome.storage.sync.set({
      keyword: keyword,
      language: language
    }, function() {
      // Hiển thị thông báo thành công
      showMessage('Cấu hình đã được lưu!', 'success');
      
      // Cập nhật ngôn ngữ
      updateLanguage(language);
    });
  }
  
  // Cập nhật ngôn ngữ giao diện
  function updateLanguage(lang) {
    const messages = getMessages(lang);
    
    // Cập nhật tất cả các phần tử có data-i18n
    document.querySelectorAll('[data-i18n]').forEach(element => {
      const key = element.getAttribute('data-i18n');
      if (messages[key]) {
        element.textContent = messages[key];
      }
    });
    
    // Cập nhật placeholder
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
      const key = element.getAttribute('data-i18n-placeholder');
      if (messages[key]) {
        element.placeholder = messages[key];
      }
    });
  }
  
  // Hiển thị thông báo
  function showMessage(message, type = 'info') {
    // Tạo element thông báo
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      top: 10px;
      right: 10px;
      background: ${type === 'success' ? '#4CAF50' : '#2196F3'};
      color: white;
      padding: 10px 15px;
      border-radius: 5px;
      font-size: 12px;
      z-index: 1000;
      animation: slideIn 0.3s ease;
    `;
    
    // Thêm CSS animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Tự động xóa sau 3 giây
    setTimeout(() => {
      notification.remove();
    }, 3000);
  }
  
  // Messages cho đa ngôn ngữ
  function getMessages(lang) {
    const messages = {
      vi: {
        title: 'Auto Image Search',
        keyword_label: 'Từ khóa đệm:',
        keyword_placeholder: 'gameplay',
        keyword_example: 'Ví dụ: "Zelda" + "gameplay" = "Zelda gameplay"',
        language_label: 'Ngôn ngữ:',
        vietnamese: 'Tiếng Việt',
        english: 'English',
        save_button: 'Lưu cấu hình',
                 usage_info: '<strong>Cách sử dụng:</strong><br>1. Bôi đen văn bản trên trang web<br>2. Icon tìm kiếm sẽ xuất hiện (góc phải dưới)<br>3. Click vào icon để mở popup kết quả tìm kiếm'
      },
      en: {
        title: 'Auto Image Search',
        keyword_label: 'Additional Keyword:',
        keyword_placeholder: 'gameplay',
        keyword_example: 'Example: "Zelda" + "gameplay" = "Zelda gameplay"',
        language_label: 'Language:',
        vietnamese: 'Tiếng Việt',
        english: 'English',
        save_button: 'Save Settings',
                 usage_info: '<strong>How to use:</strong><br>1. Select text on webpage<br>2. Search icon will appear (bottom right)<br>3. Click icon to open search result popup'
      }
    };
    
    return messages[lang] || messages['vi'];
  }
}); 