// Firebase Config
const firebaseConfig = {
    apiKey: "AIzaSyA3s_HCLrwl4ApUKLV_GDQ-FdPrUID3YAw",
    authDomain: "word-best-8a43b.firebaseapp.com",
    databaseURL: "https://word-best-8a43b-default-rtdb.firebaseio.com",
    projectId: "word-best-8a43b",
    storageBucket: "word-best-8a43b.appspot.com",
    messagingSenderId: "828438433538",
    appId: "1:828438433538:web:020038e19f7f9dc26afc1b",
    measurementId: "G-MKZDDZ30JT"
  };
  
  firebase.initializeApp(firebaseConfig);
  
  // === Auth State Check ===
  firebase.auth().onAuthStateChanged((user) => {
    if (user) {
      document.getElementById("logoutBtn")?.style.display = "block";
    } else {
      alert("You're logged out. Redirecting to login page.");
      window.location.href = "login.html";
    }
  });
  
  // === Logout ===
  function logout() {
    firebase.auth().signOut().then(() => {
      alert("Logged out.");
      window.location.href = "login.html";
    });
  }
  
  // === Show Messages ===
  function showMessages() {
    document.getElementById("content").innerHTML = "";
    document.getElementById("chatBox").style.display = "block";
    loadMessages();
  }
  
  // === Send Message ===
  function sendMessage() {
    const msg = document.getElementById("chatInput").value;
    const user = firebase.auth().currentUser;
    if (!user || msg.trim() === "") return;
  
    const chatRef = firebase.database().ref("messages");
    chatRef.push({
      uid: user.uid,
      message: msg,
      timestamp: Date.now()
    });
  
    document.getElementById("chatInput").value = "";
  }
  
  // === Load Messages ===
  function loadMessages() {
    const chatRef = firebase.database().ref("messages");
    chatRef.on("value", (snapshot) => {
      const chatMessages = document.getElementById("chatMessages");
      chatMessages.innerHTML = "";
      snapshot.forEach((child) => {
        const data = child.val();
        const msgEl = document.createElement("div");
        msgEl.textContent = data.message;
        chatMessages.appendChild(msgEl);
      });
    });
  }
  
  // === Search Users ===
  function searchUsers() {
    const searchValue = document.getElementById('searchInput').value.toLowerCase();
    const resultsContainer = document.getElementById('searchResults');
    resultsContainer.innerHTML = "";
  
    firebase.database().ref("users").once("value", snapshot => {
      snapshot.forEach(child => {
        const user = child.val();
        if (user.nickname && user.nickname.toLowerCase().includes(searchValue)) {
          const userDiv = document.createElement("div");
          userDiv.style.marginBottom = "10px";
  
          userDiv.innerHTML = `
            <img src="${user.profilePic || 'default-profile.png'}" alt="Profile" style="width:50px;height:50px;border-radius:50%;margin-right:10px;">
            <strong>${user.nickname}</strong><br>
            <em>${user.description || "No description"}</em><br>
            <button onclick="viewUserProfile('${child.key}')">View Profile</button>
            <hr>
          `;
          resultsContainer.appendChild(userDiv);
        }
      });
    });
  }
  
  // === View User Profile ===
  function viewUserProfile(userId) {
    localStorage.setItem("viewProfileUserId", userId);
    window.location.href = "profile.html";
  }
  
  // === Show Home (Welcome Message) ===
  function showHome() {
    document.getElementById("chatBox").style.display = "none";
    document.getElementById("content").innerHTML = `
      <h2>Welcome to your Dashboard</h2>
      <p>Select a menu item to get started.</p>
    `;
  }
  