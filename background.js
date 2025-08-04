// Service Worker cho Chrome Extension
let selectedText = '';

// Khởi tạo extension
chrome.runtime.onInstalled.addListener(() => {
  // console.log('🔍 Auto Search: Extension installed/updated');
  // Tạo context menu
  chrome.contextMenus.create({
    id: "searchImages",
    title: chrome.i18n.getMessage("contextMenuTitle"),
    contexts: ["selection"]
  });
  // console.log('🔍 Auto Search: Context menu created');
  
  // Thiết lập giá trị mặc định cho storage
  chrome.storage.sync.get(['keyword', 'language'], (result) => {
    if (!result.keyword) {
      chrome.storage.sync.set({ keyword: 'gameplay' });
      // console.log('🔍 Auto Search: Default keyword set');
    }
    if (!result.language) {
      chrome.storage.sync.set({ language: 'vi' });
      // console.log('🔍 Auto Search: Default language set');
    }
  });
});

// Xử lý khi click vào context menu
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "searchImages") {
    selectedText = info.selectionText;
    performImageSearch(selectedText);
  }
});

// Xử lý khi click vào action button (icon extension)
chrome.action.onClicked.addListener(async (tab) => {
  // Lấy text được chọn từ active tab
  try {
    const [result] = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      function: getSelectedText
    });
    
    if (result.result && result.result.trim()) {
      selectedText = result.result;
      performImageSearch(selectedText);
    } else {
      // Nếu không có text được chọn, mở popup để cấu hình
      chrome.action.setPopup({ popup: 'popup.html' });
    }
  } catch (error) {
    console.error('Error getting selected text:', error);
  }
});

// Hàm lấy text được chọn từ trang web
function getSelectedText() {
  return window.getSelection().toString();
}

// Hàm thực hiện tìm kiếm hình ảnh và video
async function performImageSearch(text) {
  if (!text || !text.trim()) {
    return;
  }
  
  // Lấy cấu hình từ storage
  const config = await chrome.storage.sync.get(['keyword']);
  const keyword = config.keyword || 'gameplay';
  
  // Tạo query tìm kiếm
  const searchQuery = keyword ? `${text} ${keyword}` : text;
  const encodedQuery = encodeURIComponent(searchQuery);
  
  // Tạo URLs cho Google Images và YouTube
  const googleImagesUrl = `https://www.google.com/search?tbm=isch&q=${encodedQuery}`;
  const youtubeUrl = `https://www.youtube.com/results?search_query=${encodedQuery}`;
  
  // console.log('🔍 Auto Search: Opening Google Images:', googleImagesUrl);
  // console.log('🔍 Auto Search: Opening YouTube:', youtubeUrl);
  
  // Mở Google Images tab
  chrome.tabs.create({ 
    url: googleImagesUrl,
    active: true
  });
  
  // Mở YouTube tab
  chrome.tabs.create({ 
    url: youtubeUrl,
    active: false
  });
}

// Lắng nghe message từ popup và content script
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  // console.log('🔍 Auto Search: Received message:', request);
  
  if (request.action === 'searchImages' && request.text) {
    // console.log('🔍 Auto Search: Performing search from background');
    performImageSearch(request.text);
    sendResponse({ success: true });
  }
  
  if (request.action === 'openNewTab' && request.url) {
    // console.log('🔍 Auto Search: Opening new tab:', request.url);
    chrome.tabs.create({ url: request.url });
    sendResponse({ success: true });
  }
}); 