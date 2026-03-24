// Gắn CSS vào document
const style = document.createElement("style");
style.textContent = `
.chat-toggle-btn {
    position: fixed;
    bottom: 20px;
    right: 20px;
    width: 60px;
    height: 60px;
    background-image: url('https://sgoland.vn/assets/img/messenger-icon.png');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    border: none;
    border-radius: 50%;
    cursor: pointer;
    z-index: 10000;
}

#chatContainer {
    position: fixed;
    bottom: 100px;
    right: 20px;
    z-index: 9999;
}

.chat-widget {
    width: 100%;
    max-width:350px;
    border-radius: 16px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
    overflow: hidden;
    border: 2px solid #016938;
    animation: slideUp 0.4s ease-out;
    background: white;
    position: relative;
    font-family: Roboto, sans-serif;
}

.chat-widget-hidden {
    animation: slideDown 0.4s ease-in forwards;
}


@keyframes slideUp {
    from {
        transform: translateY(50px);
        opacity: 0;
    }

    to {
        transform: translateY(0);
        opacity: 1;
    }
}

.chat-header {
    background: #016938;
    color: white;
    padding: 16px;
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    min-height: 35px;
    height:100%;
}

    .chat-header .title {
        font - size: 14px;
        margin-left: 10px;
        margin-right: 20px;
    }

.chat-content {
    background: white;
    max-height: 380px;
    overflow-y: auto;
    scroll-behavior: smooth;
}

.chat-title {
    padding: 10px 0 0 10px;
    font-weight: bold;
    font-size: 14px;
    margin-bottom: 10px;
}

.chat-item {
    display: flex;
    align-items: center;
    padding: 10px;
    cursor: pointer;
    border-top: 1px solid #ebebeb;
    transition: background 0.2s;
}

    .chat-item:hover {
        background-color: #e8e8e8;
    }

    .chat-item img {
        width: 36px;
        height: 36px;
        border-radius: 50%;
        margin-right: 10px;
    }

.sender-name {
    font-weight: bold;
    font-size: 14px;
    margin-bottom: 2px;
    color: #000;
}

.message-preview {
    font-size: 12px;
    color: #666;
}

.chat-message {
    font-size: 14px;
    color: #333;
}

.chat-time {
    font-size: 12px;
    color: #999;
    margin-left: auto;
}

.chat-footer {
    padding: 16px;
    text-align: center;
}

.new-chat-btn {
    background-color: #016938;
    color: white;
    padding: 10px 16px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    font-weight: bold;
}

    .new-chat-btn:hover {
        opacity: 0.8;
    }

.close-btn {
    position: absolute;
    top: 8px;
    right: 12px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
}

    .close-btn svg {
        width: 20px;
        height: 20px;
        stroke: white;
        transition: stroke 0.2s;
    }

    .close-btn:hover svg {
        stroke: #ccc;
    }

.chat-option-btn {
    background: none;
    color: #0078FF;
    border: 1px solid #0078FF;
    padding: 8px 12px;
    border-radius: 18px;
    font-size: 14px;
    cursor: pointer;
    width: fit-content;
    transition: background 0.2s, color 0.2s;
}

    .chat-option-btn:hover {
        background: #0078FF;
        color: white;
    }

.chat-input-container {
    padding: 12px;
    border-top: 1px solid #eee;
    display: flex;
    align-items: center;
    gap: 8px;
}

.chat-input {
    flex: 1;
    padding: 10px 12px;
    border-radius: 20px;
    border: 1px solid #ccc;
    outline: none;
    font-size: 14px;
}

.chat-icon-btn {
    background: none;
    border: none;
    cursor: pointer;
}

.send-btn {
    background-color: #0078FF;
    color: white;
    border: none;
    border-radius: 20px;
    padding: 8px 14px;
    cursor: pointer;
    font-size: 14px;
}
.img-chat2 img:last-child{
    transform: translateX(-30px);
}

.chat-header2 {
    background: #016938;
    position: relative;
    padding: 10px 0;
}
.chat-header2 .chat-title {
    font-size: 12px;
    margin-right: 20px;
    color:white;
}
.chat-header-child{
    display: grid;
    gap: 5px;
    grid-template-columns: 10% 50px auto;
    align-items: center;
}
.chat-header2 .img-chat2 {
    display: flex;
    align-items: center;
}

.chat-header2 button {
    background: none;
    border: none;
    cursor: pointer;
    margin-right: 10px;
}
.img-chat2 img {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    margin-right: 10px;
}
.chat-body{
    padding: 10px;
}
.chat-time {
    font-size: 14px;
    color: #666;
    margin-left: auto;
    text-align: center;
}
.chat-content2 {
    max-height: 400px;
    overflow-y: auto;
    padding: 10px;
    scroll-behavior: smooth;
}
.chat-content2 .chat-message {
    font-size: 14px;
    color: white;
    margin-top:10px;
    margin-bottom: 10px;
    background: #016938;
    padding: 10px;
    border-radius: 5px;
}
.chat-content2 .chat-option-btn {
    background: none;
    color: #016938;
    border: 1px solid #016938;
    padding: 8px 12px;
    border-radius: 5px;
    font-size: 14px;
    cursor: pointer;
    width: fit-content;
    transition: background 0.2s, color 0.2s;
}

.chat-content2 .chat-option-btn:hover {
    background: #016938;
    color: white;
    border: 1px solid #016938;
}

.chat-options{
    display: flex;
    flex-direction: column;
    gap:10px;
}
.user-chat-avatar {
    display: flex;
    align-items: center;
    gap: 5px;
}
.user-chat-avatar img{
    width: 30px;
    height: 30px;
    border-radius: 50%;
    object-fit: cover;
}
.user-chat-name{
    font-size: 13px;
    color: #666;
}
.chatappend{
    display: flex;
    margin-bottom: 12px;
}
.chatappendimg img{
    width: 200px;
    height: auto;
    margin-top:10px;
    margin-bottom: 10px;
}
    .chatcont{
    padding:20px 10px 0 20px;
    }

    .form{
    padding:20px;
    }

    .border-box {
    background: #fff;
    border: 1px solid #ebebeb;
    border-radius: 5px;
    padding: 10px;
    display: flex;
    flex-direction: column;
    transition: border-color .3s;
}


    .mb-3 {
    margin-bottom: 1rem !important;
}
    .border-box label{
        font-size: 12px;
        display: inline-block;
    }

    .border-box input {
    border: none;
    padding: 0;
    padding-top: 0px;
    padding-right: 0px;
    padding-bottom: 0px;
    padding-left: 0px;
}
    button, input, optgroup, select, textarea {
    margin: 0;
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
}
    .form-control {
    display: block;
    width: 100%;
    padding: .375rem .75rem;
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.5;
    color: #212529;
    background-color: #fff;
    background-clip: padding-box;
    border: 1px solid #ced4da;
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    border-radius: .375rem;
    transition: border-color .15s ease-in-out, box-shadow .15s ease-in-out;
}
        .border-box input:focus {
    box-shadow:none;
    border:none;
     border-color: #80bdff;
}

`;
document.head.appendChild(style);

// Biến toàn cục lưu giao diện danh sách hội thoại
let chatListHTML = "";
let chatContent = "";
let chatDetailElement = null;

// Khi DOM sẵn sàng
document.addEventListener("DOMContentLoaded", function () {
  const chatContainer = document.createElement("div");
  chatContainer.id = "chatContainer";
  document.body.appendChild(chatContainer);

  const toggleButton = document.createElement("button");
  toggleButton.id = "showchatai";
  toggleButton.className = "chat-toggle-btn";
  toggleButton.setAttribute("aria-label", "Toggle Chat");
  document.body.appendChild(toggleButton);

  toggleButton.addEventListener("click", function () {
    const existingChatBox = document.getElementById("chatBox");

    if (existingChatBox) {
      existingChatBox.style.display =
        existingChatBox.style.display === "none" ? "block" : "none";
      return;
    }

    chatContainer.innerHTML = `
    <div class="chat-widget" id="chatBox">
        <div class="chat-content">
            <div class="chatcont">Hãy giới thiệu về bạn theo mẫu dưới đây và bắt đầu trò chuyện với chúng tôi.</div>
            <div class="form">
                <div class="border-box mb-3" id="boxxname">
                    <label>Họ và tên</label>
                    <input type="text" class="form-control" id="fillname" placeholder="Nhập họ và tên">
                </div>
                <div class="border-box mb-3" id="boxxphone">
                    <label>Số điện thoại</label>
                    <input type="number" class="form-control" id="fillphone" placeholder="Nhập số điện thoại">
                </div>
                <div class="border-box mb-3" id="boxxemail">
                    <label>Email liên hệ</label>
                    <input type="email" class="form-control" id="fillemail" placeholder="Nhập email của bạn">
                </div>
                <div class="d-flex align-items-center gap-3">
                    <button class="btnactionchat new-chat-btn start-chat" onclick="handleChatItemClick()">Bắt đầu</button>
                    <button class="btnactionchat new-chat-btn cancel-chat">Hủy</button>
                </div>
            </div>
        </div>
    </div>
    `;
    // Lưu HTML ban đầu
    chatContent = document.getElementById("chatBox").innerHTML;
  });
});

// Khi click vào item chat
function handleChatItemClick() {
  const chatBox = document.getElementById("chatBox");

  // Nếu đã có phần chi tiết thì hiển thị lại
  if (chatDetailElement) {
    chatBox.innerHTML = "";
    chatBox.appendChild(chatDetailElement);
    return;
  }

  const detailDiv = document.createElement("div");
  detailDiv.innerHTML = `
            <div class="chat-header2">
        <div class="chat-header-child">
            <button onclick="renderChatList()">
                <svg fill="#fff" height="24px" width="24px" viewBox="0 0 477.175 477.175" stroke="#fff"
                    xmlns="http://www.w3.org/2000/svg">
                    <g>
                        <path d="M145.188,238.575l215.5-215.5c5.3-5.3,5.3-13.8,0-19.1s-13.8-5.3-19.1,0l-225.1,225.1
                        c-5.3,5.3-5.3,13.8,0,19.1l225.1,225c2.6,2.6,6.1,4,9.5,4s6.9-1.3,9.5-4c5.3-5.3,5.3-13.8,0-19.1L145.188,238.575z" />
                    </g>
                </svg>
            </button>
        </div>
    </div>
    <div class="chat-body chat-content2">
        <div class="user-chat-avatar">
            <img src="https://placehold.jp/3d4070/ffffff/40x40.png" alt="Avatar 1">
            <div style="display: flex; align-items: center; gap: 10px;">
                <div class="user-chat-name">ChatAI</div>
                <div class="chat-time" id="botTime"></div>
            </div>
        </div>
        <div class="chat-message">
            Chào bạn, bạn đang cần hỗ trợ thông tin gì ạ?
        </div>
        <div class="chat-options">
            <button class="chat-option-btn">Tìm hiểu ChatAI là gì?</button>
            <button class="chat-option-btn">Dùng thử</button>
            <button class="chat-option-btn">Hướng dẫn sử dụng</button>
            <button class="chat-option-btn">Mua gói dịch vụ</button>
        </div>
    </div>

    <div class="chat-input-container">
        <input
            type="text"
            id="chatInput"
            class="chat-input"
            placeholder="Nhập tin nhắn..."
            oninput="toggleButtons()"
            onblur="toggleButtons()"
            onkeypress="handleKeyPress(event)"
        >
        <button class="chat-icon-btn" id="emojiBtn">
            <img src="https://img.icons8.com/ios-glyphs/24/null/happy--v1.png" alt="Emoji">
        </button>
        <button class="chat-icon-btn" id="attachBtn" onclick="triggerFileInput()">
            <img src="https://img.icons8.com/ios-glyphs/24/null/attach.png" alt="Attach">
        </button>
        <input type="file" id="fileInput" style="display: none;" onchange="handleFileAttach(event)">
        <button class="send-btn" id="sendBtn" onclick="sendMessage()" style="display: none;">Gửi</button>
    </div>
    `;
  chatDetailElement = detailDiv;

  chatBox.innerHTML = "";
  chatBox.appendChild(chatDetailElement);

  document.getElementById("botTime").textContent = getCurrentTime();

  // 👉 Gán sự kiện click cho từng button chat-option-btn
  const optionButtons = document.querySelectorAll(".chat-option-btn");
  optionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const text = button.textContent.trim();
      document.getElementById("chatInput").value = text;
      sendMessage();
    });
  });
}

function renderChatList() {
  const chatBox = document.getElementById("chatBox");
  chatBox.innerHTML = `
        <button class="close-btn" onclick="toggleChatVisibility()" aria-label="Đóng">
            <svg viewBox="-0.5 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 21.32L21 3.32" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M3 3.32L21 21.32" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        </button>
        <div class="chat-header">
            <div style="display:flex; align-items:center;">
                <img src="https://img.icons8.com/ios-filled/50/ffffff/chat--v1.png" style="width: 24px;">
                    <span class="title">Quản lý khách hàng qua tin nhắn</span>
            </div>
        </div>
        <div class="chat-content">
            <div class="chat-title">Danh sách hội thoại</div>
            <div class="chat-item" onclick="handleChatItemClick()">
                <img src="https://placehold.jp/60x60.png">
                    <div>
                        <div class="chat-message">
                            <div class="sender-name">Vũ Thị Ánh</div>
                            <div class="message-preview">Gửi cho bạn một tin nhắn</div>
                        </div>
                    </div>
                    <div class="chat-time">2 giờ</div>
            </div>
            <div class="chat-item" onclick="handleChatItemClick()">
                <img src="https://placehold.jp/60x60.png">
                    <div>
                        <div class="chat-message">
                            <div class="sender-name">Nguyễn Ngọc Hoàng Linh</div>
                            <div class="message-preview">Gửi cho bạn một tin nhắn</div>
                        </div>
                    </div>
                    <div class="chat-time">2 giờ</div>
            </div>
                        <div class="chat-item" onclick="handleChatItemClick()">
                <img src="https://placehold.jp/60x60.png">
                    <div>
                        <div class="chat-message">
                            <div class="sender-name">Nguyễn Ngọc Hoàng Linh</div>
                            <div class="message-preview">Gửi cho bạn một tin nhắn</div>
                        </div>
                    </div>
                    <div class="chat-time">2 giờ</div>
            </div>
                        <div class="chat-item" onclick="handleChatItemClick()">
                <img src="https://placehold.jp/60x60.png">
                    <div>
                        <div class="chat-message">
                            <div class="sender-name">Nguyễn Ngọc Hoàng Linh</div>
                            <div class="message-preview">Gửi cho bạn một tin nhắn</div>
                        </div>
                    </div>
                    <div class="chat-time">2 giờ</div>
            </div>
                        <div class="chat-item" onclick="handleChatItemClick()">
                <img src="https://placehold.jp/60x60.png">
                    <div>
                        <div class="chat-message">
                            <div class="sender-name">Nguyễn Ngọc Hoàng Linh</div>
                            <div class="message-preview">Gửi cho bạn một tin nhắn</div>
                        </div>
                    </div>
                    <div class="chat-time">2 giờ</div>
            </div>
                        <div class="chat-item" onclick="handleChatItemClick()">
                <img src="https://placehold.jp/60x60.png">
                    <div>
                        <div class="chat-message">
                            <div class="sender-name">Nguyễn Ngọc Hoàng Linh</div>
                            <div class="message-preview">Gửi cho bạn một tin nhắn</div>
                        </div>
                    </div>
                    <div class="chat-time">2 giờ</div>
            </div>
        </div>
        <div class="chat-footer">
            <button class="new-chat-btn" onclick="handleChatItemClick()">Tạo hội thoại mới!</button>
        </div>
  `;
}
//Đóng/mở widget chat
function toggleChatVisibility() {
  const chatBox = document.getElementById("chatBox");
  if (chatBox) {
    chatBox.style.display = chatBox.style.display === "none" ? "block" : "none";
  }
}

function handleKeyPress(event) {
  if (event.key === "Enter") {
    event.preventDefault(); // Ngăn form submit mặc định nếu có
    sendMessage();
  }
}
function sendMessage() {
  const input = document.getElementById("chatInput");
  const message = input.value.trim();

  if (message) {
    hideChatOptions();
    appendMessage(message, "user");
    input.value = "";

    // 👉 Thêm dòng này: Hiển thị "Trợ lý ảo đang trả lời..."
    appendMessage("Trợ lý ảo đang trả lời...", "bot");

    setTimeout(() => {
      const reply = generateBotReply(message);

      // Xóa đoạn "Trợ lý ảo đang trả lời..."
      removeLastBotMessageIfLoading();

      appendMessage(reply, "bot");
    }, 1000);
  }
}

function appendMessage(text, sender) {
  const messageWrapper = document.createElement("div");
  messageWrapper.classList.add("chatappend");
  messageWrapper.style.display = "flex";
  messageWrapper.style.flexDirection = "column";
  messageWrapper.style.alignItems =
    sender === "user" ? "flex-end" : "flex-start";

  // Nếu là bot thì thêm ảnh + tên + giờ
  if (sender === "bot") {
    const botInfo = document.createElement("div");
    botInfo.style.display = "flex";
    botInfo.style.alignItems = "center";
    botInfo.style.gap = "8px";
    botInfo.style.marginBottom = "4px";

    const avatar = document.createElement("img");
    avatar.src = "https://placehold.jp/3d4070/ffffff/40x40.png"; // Avatar bot
    avatar.alt = "Bot Avatar";
    avatar.style.width = "30px";
    avatar.style.height = "30px";
    avatar.style.borderRadius = "50%";

    const name = document.createElement("span");
    name.textContent = "ChatAI";
    name.style.color = "#666";
    name.style.fontSize = "13px";

    const time = document.createElement("span");
    time.textContent = getCurrentTime(); // thêm hàm lấy giờ
    time.style.fontSize = "12px";
    time.style.color = "#999";

    botInfo.appendChild(avatar);
    botInfo.appendChild(name);
    botInfo.appendChild(time);
    messageWrapper.appendChild(botInfo);
  }

  const messageElement = document.createElement("div");
  messageElement.style.padding = "10px 14px";
  messageElement.style.borderRadius = "12px";
  messageElement.style.maxWidth = "80%";
  messageElement.style.fontSize = "14px";
  messageElement.style.lineHeight = "1.4";
  messageElement.style.wordBreak = "break-word";

  if (sender === "user") {
    messageElement.style.backgroundColor = "#0078FF";
    messageElement.style.color = "white";
  } else {
    messageElement.style.backgroundColor = "#f1f1f1";
    messageElement.style.color = "#333";
  }

  messageElement.textContent = text;
  messageWrapper.appendChild(messageElement);

  const contentArea = document.querySelector(".chat-content2");
  if (contentArea) {
    contentArea.appendChild(messageWrapper);
    contentArea.scrollTop = contentArea.scrollHeight;
  }
}

function appendImage(imageURL, sender) {
  const messageWrapper = document.createElement("div");
  messageWrapper.classList.add("chatappendimg"); // Thêm class ở đây
  messageWrapper.style.display = "flex";
  messageWrapper.style.justifyContent =
    sender === "user" ? "flex-end" : "flex-start";

  const imageElement = document.createElement("img");
  imageElement.src = imageURL;
  imageElement.style.maxWidth = "200px";
  imageElement.style.borderRadius = "12px";
  imageElement.style.boxShadow = "0 2px 6px rgba(0,0,0,0.2)";

  messageWrapper.appendChild(imageElement);

  const contentArea = document.querySelector(".chat-content2");
  if (contentArea) {
    contentArea.appendChild(messageWrapper);
  }
  contentArea.scrollTop = contentArea.scrollHeight;
}

function generateBotReply(userMessage) {
  const lower = userMessage.toLowerCase();

  if (lower.includes("chatai là gì")) {
    return "ChatAI là nền tảng chăm sóc khách hàng đa kênh, hỗ trợ AI để nâng cao trải nghiệm người dùng.";
  }
  if (lower.includes("dùng thử")) {
    return "Bạn có thể đăng ký dùng thử miễn phí tại https://sgoland.vn.";
  }
  if (lower.includes("hướng dẫn") || lower.includes("sử dụng")) {
    return "Bạn có thể xem video và tài liệu hướng dẫn sử dụng tại https://sgoland.vn.";
  }
  if (lower.includes("mua") || lower.includes("gói dịch vụ")) {
    return "Để mua gói dịch vụ, vui lòng truy cập trang thanh toán của chúng tôi hoặc liên hệ bộ phận kinh doanh.";
  }

  if (lower.includes("chatai")) {
    return "ChatAI là nền tảng chăm sóc khách hàng qua tin nhắn đa kênh.";
  }
  if (lower.includes("giá") || lower.includes("bao nhiêu")) {
    return "Bạn có thể xem bảng giá dịch vụ tại trang chủ của chúng tôi.";
  }
  if (lower.includes("jpg") || lower.includes("png") || lower.includes("ảnh")) {
    return "Cảm ơn bạn đã gửi hình ảnh! Mình có thể giúp gì cho bạn ạ?";
  }
  if (
    lower.includes("pdf") ||
    lower.includes("doc") ||
    lower.includes("file")
  ) {
    return "Chúng tôi đã nhận được tệp bạn gửi.";
  }
  return "Cảm ơn bạn đã gửi tin nhắn! Chúng tôi sẽ phản hồi sớm.";
}

function toggleButtons() {
  const input = document.getElementById("chatInput");
  const attachBtn = document.getElementById("attachBtn");
  const sendBtn = document.getElementById("sendBtn");

  if (input.value.trim() !== "") {
    // Có nội dung
    attachBtn.style.display = "none";
    sendBtn.style.display = "inline-block";
    hideChatOptions();
  } else {
    // Không có nội dung hoặc blur
    attachBtn.style.display = "inline-block";
    sendBtn.style.display = "none";
  }
}
function getCurrentTime() {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function triggerFileInput() {
  document.getElementById("fileInput").click();
}

function handleFileAttach(event) {
  const file = event.target.files[0];
  if (file) {
    hideChatOptions();
    const fileURL = URL.createObjectURL(file);

    if (file.type.startsWith("image/")) {
      // Nếu là ảnh: hiển thị ảnh trước
      appendImage(fileURL, "user");

      // 👉 Sau khi hiển thị ảnh, mới hiển thị "Trợ lý ảo đang trả lời..."
      setTimeout(() => {
        appendMessage("Trợ lý ảo đang trả lời...", "bot");

        setTimeout(() => {
          const reply = generateBotReply("ảnh");

          removeLastBotMessageIfLoading();
          appendMessage(reply, "bot");
        }, 1000);
      }, 200); // delay nhẹ để đảm bảo ảnh đã được render
    } else {
      // Nếu không phải ảnh: hiển thị tên file
      appendMessage(`📎 ${file.name}`, "user");

      // 👉 Hiển thị "Trợ lý ảo đang trả lời..." ngay sau khi hiển thị tên file
      appendMessage("Trợ lý ảo đang trả lời...", "bot");

      setTimeout(() => {
        const reply = generateBotReply(file.name);
        removeLastBotMessageIfLoading();
        appendMessage(reply, "bot");
      }, 1000);
    }

    // Reset input
    event.target.value = "";
  }
}

function hideChatOptions() {
  const options = document.querySelector(".chat-options");
  if (options) {
    options.style.display = "none";
  }
}

function removeLastBotMessageIfLoading() {
  const contentArea = document.querySelector(".chat-content2");
  if (!contentArea) return;

  const allMessages = contentArea.querySelectorAll(".chatappend");
  const lastMessage = allMessages[allMessages.length - 1];

  if (
    lastMessage &&
    lastMessage.innerText.includes("Trợ lý ảo đang trả lời...")
  ) {
    contentArea.removeChild(lastMessage);
  }
}
