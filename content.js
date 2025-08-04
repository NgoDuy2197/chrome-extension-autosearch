// Content Script - chạy trên trang web
let selectedText = '';
let searchIcon = null;

// Lắng nghe sự kiện chọn text
document.addEventListener('mouseup', (event) => {
  // console.log('🔍 Auto Search: Mouse up event triggered');
  
  // Kiểm tra xem click có phải trên icon không
  if (event.target.closest('#auto-search-icon')) {
    // console.log('🔍 Auto Search: Click detected on icon, ignoring mouseup');
    return;
  }
  
  const selection = window.getSelection();
  selectedText = selection.toString().trim();
  // console.log('🔍 Auto Search: Selected text:', selectedText);
  
  // Xóa icon cũ nếu có
  removeSearchIcon();
  
  // Hiển thị icon tìm kiếm nếu có text được chọn
  if (selectedText && selectedText.length > 0) {
    // console.log('🔍 Auto Search: Showing search icon');
    showSearchIcon();
  } else {
    // console.log('🔍 Auto Search: No text selected, hiding icon');
  }
});

// Lắng nghe message từ background script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getSelectedText') {
    sendResponse({ text: selectedText });
  }
});

// Hàm để lấy text được chọn (có thể gọi từ background script)
function getSelectedText() {
  return window.getSelection().toString();
}

// Hiển thị icon tìm kiếm
function showSearchIcon() {
  // console.log('🔍 Auto Search: Creating search icon...');
  // Xóa icon cũ nếu có
  removeSearchIcon();
  
  // Lấy vị trí cuối của đoạn văn bản được chọn
  const selection = window.getSelection();
  let iconPosition = { x: 20, y: 20 }; // Vị trí mặc định
  
  if (selection.rangeCount > 0) {
    const range = selection.getRangeAt(0);
    const rect = range.getBoundingClientRect();
    
    // Tính toán vị trí cuối đoạn văn bản
    iconPosition = {
      x: rect.right + window.scrollX + 10, // Cách bên phải 10px
      y: rect.bottom + window.scrollY + 5  // Cách dưới 5px
    };
    
    // Đảm bảo icon không vượt ra ngoài màn hình
    const iconSize = 48;
    const maxX = window.innerWidth - iconSize - 10;
    const maxY = window.innerHeight - iconSize - 10;
    
    iconPosition.x = Math.min(iconPosition.x, maxX);
    iconPosition.y = Math.min(iconPosition.y, maxY);
    iconPosition.x = Math.max(iconPosition.x, 10);
    iconPosition.y = Math.max(iconPosition.y, 10);
  }
  
  // Tạo icon tìm kiếm
  searchIcon = document.createElement('div');
  searchIcon.id = 'auto-search-icon';
  searchIcon.innerHTML = `
    <svg width="28" height="28" viewBox="0 0 28 28" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#4285f4;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#34a853;stop-opacity:1" />
        </linearGradient>
      </defs>
      <circle cx="14" cy="14" r="13" fill="url(#grad1)" stroke="#fff" stroke-width="1"/>
      <circle cx="10.5" cy="10.5" r="5" fill="none" stroke="#fff" stroke-width="1.5"/>
      <line x1="14" y1="14" x2="19" y2="19" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>
    </svg>
  `;
  
  // Style cho icon
  searchIcon.style.cssText = `
    position: absolute;
    left: ${iconPosition.x}px;
    top: ${iconPosition.y}px;
    width: 40px;
    height: 40px;
    background: white;
    border-radius: 50%;
    box-shadow: 0 2px 8px rgba(0,0,0,0.15), 0 1px 3px rgba(0,0,0,0.1);
    cursor: pointer;
    z-index: 999999;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    animation: fadeInScale 0.3s ease;
    pointer-events: auto;
    user-select: none;
    border: 1px solid rgba(255,255,255,0.8);
  `;
  
  // Thêm CSS animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeInScale {
      from { 
        transform: scale(0.8); 
        opacity: 0; 
      }
      to { 
        transform: scale(1); 
        opacity: 1; 
      }
    }
    #auto-search-icon:hover {
      transform: scale(1.15);
      box-shadow: 0 4px 12px rgba(0,0,0,0.25), 0 2px 6px rgba(0,0,0,0.15);
    }
  `;
  document.head.appendChild(style);
  
  // Xử lý click vào icon - sử dụng nhiều event listeners
  searchIcon.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    // console.log('🔍 Auto Search: Icon clicked!');
    if (selectedText) {
      // console.log('🔍 Auto Search: Performing search for:', selectedText);
      performImageSearch(selectedText);
    }
  });
  
  searchIcon.addEventListener('mousedown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    // console.log('🔍 Auto Search: Icon mousedown!');
  });
  
  // Thêm event listener trực tiếp vào SVG
  const svgElement = searchIcon.querySelector('svg');
  if (svgElement) {
    svgElement.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      // console.log('🔍 Auto Search: SVG clicked!');
      if (selectedText) {
        // console.log('🔍 Auto Search: Performing search for:', selectedText);
        performImageSearch(selectedText);
      }
    });
  }
  
  // Thêm vào body
  document.body.appendChild(searchIcon);
  // console.log('🔍 Auto Search: Icon added to page at position:', iconPosition);
  
  // Hiển thị thông báo nhỏ
  // showNotification('🔍 Icon tìm kiếm đã xuất hiện! Click để mở Google Images + YouTube.', 'success');
  
  // Tự động ẩn sau 10 giây
  setTimeout(() => {
    // console.log('🔍 Auto Search: Auto-hiding icon after 10 seconds');
    removeSearchIcon();
  }, 10000);
}

// Xóa icon tìm kiếm
function removeSearchIcon() {
  if (searchIcon && searchIcon.parentNode) {
    searchIcon.parentNode.removeChild(searchIcon);
    searchIcon = null;
  }
}

// Thực hiện tìm kiếm hình ảnh và video
async function performImageSearch(text) {
  // console.log('🔍 Auto Search: Starting search for:', text);
  if (!text || !text.trim()) {
    // console.log('🔍 Auto Search: No text provided, returning');
    return;
  }
  
  // Lấy cấu hình từ storage
  const config = await chrome.storage.sync.get(['keyword']);
  const keyword = config.keyword || 'gameplay';
  // console.log('🔍 Auto Search: Using keyword:', keyword);
  
  // Tạo query tìm kiếm
  const searchQuery = keyword ? `${text} ${keyword}` : text;
  const encodedQuery = encodeURIComponent(searchQuery);
  
  // Tạo URLs cho Google Images và YouTube
  const googleImagesUrl = `https://www.google.com/search?tbm=isch&q=${encodedQuery}`;
  const youtubeUrl = `https://www.youtube.com/results?search_query=${encodedQuery}`;
  
  // console.log('🔍 Auto Search: Google Images URL:', googleImagesUrl);
  // console.log('🔍 Auto Search: YouTube URL:', youtubeUrl);
  
  // Gửi message đến background script để mở 2 tab
  // console.log('🔍 Auto Search: Sending message to background script');
  chrome.runtime.sendMessage({
    action: 'searchImages',
    text: text
  });
  
  // Xóa icon sau khi click
  removeSearchIcon();
}

// Hàm này không còn cần thiết vì chúng ta sử dụng popup window

// Hiển thị thông báo
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: ${type === 'info' ? '#2196F3' : '#4CAF50'};
    color: white;
    padding: 12px 20px;
    border-radius: 6px;
    font-family: 'Segoe UI', sans-serif;
    font-size: 14px;
    z-index: 10001;
    box-shadow: 0 4px 12px rgba(0,0,0,0.3);
    animation: slideInRight 0.3s ease;
  `;
  
  // Thêm CSS animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes slideInRight {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
  
  document.body.appendChild(notification);
  
  // Tự động xóa sau 3 giây
  setTimeout(() => {
    if (notification.parentNode) {
      notification.remove();
    }
  }, 3000);
} 