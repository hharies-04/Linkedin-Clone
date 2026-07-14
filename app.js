/* -------------------------------------------------------------
 * LinkedIn Clone Application Logic
 * Interactive SPA Routing, Themes, Feed, Messaging, and States.
 * ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  
  // ==========================================
  // 1. Application State
  // ==========================================
  
  const state = {
    currentUser: {
      firstName: 'Alex',
      lastName: 'Morgan',
      headline: 'Senior Software Engineer & Tech Innovator',
      location: 'San Francisco, California, United States',
      about: 'Passionate Senior Software Engineer with 6+ years of experience crafting beautiful, state-of-the-art web architectures. I specialize in building highly scalable, performance-driven interfaces utilizing vanilla technologies and modern framework paradigms. Dedicated to mentoring developers, driving UI engineering standards, and integrating AI workflows.',
      connectionsCount: 482,
      viewersCount: 142,
      avatar: 'assets/avatar_user.png',
      banner: 'assets/profile_banner.png',
      skills: [
        { name: 'JavaScript (ES6+)', count: 47 },
        { name: 'CSS Grid & Flexbox', count: 38 },
        { name: 'Frontend Architecture', count: 32 },
        { name: 'UI Engineering', count: 29 }
      ]
    },
    
    posts: [
      {
        id: 'post-1',
        authorName: 'Sarah Jenkins',
        authorTitle: 'VP of Product at Google',
        authorAvatar: 'assets/avatar_sarah.png',
        timeStr: '2h • 🌐',
        content: 'Excited to announce that we are launching our next-generation AI developer tools next week! The developer velocity increases we are seeing internally are absolutely incredible. Can\'t wait to share this with the community. What are your thoughts on AI-driven code generation? 🚀 #AI #DeveloperVelocity #Innovate',
        image: 'assets/post_image_1.png',
        likes: 124,
        likedByUser: false,
        comments: [
          {
            commenterName: 'David Chen',
            commenterTitle: 'Engineering Manager at Meta',
            commenterAvatar: 'assets/avatar_david.png',
            text: 'This is huge, Sarah! AI tools are definitely rewriting the baseline of coding output. Looking forward to the launch!',
            timeStr: '1h'
          }
        ]
      },
      {
        id: 'post-2',
        authorName: 'Marcus Aurelius',
        authorTitle: 'Leadership Coach & Author',
        authorAvatar: 'assets/avatar_marcus.png',
        timeStr: '5h • 🌐',
        content: 'True leadership is not about being in charge. It is about taking care of those in your charge. When we build cultures of psychological safety, collaboration, and high trust, people thrive and deliver outstanding results naturally. Let\'s lead with empathy today.',
        image: '',
        likes: 312,
        likedByUser: true,
        comments: []
      },
      {
        id: 'post-3',
        authorName: 'Stanford Engineering',
        authorTitle: 'Stanford University • 120,402 followers',
        authorAvatar: 'assets/avatar_stanford.png',
        timeStr: '1d • 🌐',
        content: 'Our latest research paper on browser engine optimizations highlights how caching styles and offloading paint cycles dynamically can reduce mobile CPU battery drain by up to 25%. Read the full publication here. #WebDev #Science #Stanford',
        image: 'assets/post_image_2.png',
        likes: 542,
        likedByUser: false,
        comments: []
      }
    ],

    invitations: [
      {
        id: 'inv-1',
        name: 'Elena Rostova',
        headline: 'AI Research Scientist at OpenAI',
        avatar: 'assets/avatar_elena.png',
        mutual: 14
      },
      {
        id: 'inv-2',
        name: 'Jason Brody',
        headline: 'Lead UX Designer at Figma',
        avatar: 'assets/avatar_jason.png',
        mutual: 8
      }
    ],

    recommendations: [
      {
        id: 'rec-1',
        name: 'Emily Watson',
        headline: 'DevOps Engineer at Netflix',
        avatar: 'assets/avatar_emily.png',
        mutual: 22,
        banner: 'assets/banner_rec1.png'
      },
      {
        id: 'rec-2',
        name: 'Liam Neeson',
        headline: 'Security Consultant at CrowdStrike',
        avatar: 'assets/avatar_liam.png',
        mutual: 5,
        banner: 'assets/banner_rec2.png'
      },
      {
        id: 'rec-3',
        name: 'Sophia Loren',
        headline: 'Technical Recruiter at Stripe',
        avatar: 'assets/avatar_sophia.png',
        mutual: 18,
        banner: 'assets/banner_rec3.png'
      }
    ],

    jobs: [
      {
        id: 'job-1',
        title: 'Senior Frontend Developer',
        company: 'Google',
        location: 'Mountain View, CA',
        type: 'hybrid',
        fullTime: true,
        logoText: 'G',
        postedTime: '1 day ago'
      },
      {
        id: 'job-2',
        title: 'Full Stack Engineer (JS/Node)',
        company: 'Stripe',
        location: 'San Francisco, CA',
        type: 'remote',
        fullTime: true,
        logoText: 'S',
        postedTime: '3 days ago'
      },
      {
        id: 'job-3',
        title: 'UI/UX Engineer',
        company: 'Figma',
        location: 'San Francisco, CA',
        type: 'hybrid',
        fullTime: true,
        logoText: 'F',
        postedTime: '5 days ago'
      },
      {
        id: 'job-4',
        title: 'Developer Advocate',
        company: 'Vercel',
        location: 'Remote',
        type: 'remote',
        fullTime: true,
        logoText: 'V',
        postedTime: '2 hours ago'
      }
    ],

    conversations: [
      {
        id: 'chat-sarah',
        contactName: 'Sarah Jenkins',
        contactTitle: 'VP of Product at Google',
        contactAvatar: 'assets/avatar_sarah.png',
        online: true,
        unread: true,
        messages: [
          { text: 'Hi Alex, hope you are doing well! I saw your recent post about web optimizations.', sender: 'them', time: '4:15 PM' },
          { text: 'Hey Sarah! Yes, I have been looking deeply into styling engines lately.', sender: 'me', time: '4:20 PM' },
          { text: 'Awesome. Would you be open to a quick call tomorrow to discuss our new dev tools initiative? I think your background aligns perfectly.', sender: 'them', time: '4:22 PM' }
        ],
        botReplies: [
          'Excellent! Let\'s schedule it for 2 PM tomorrow. I\'ll send a calendar invite.',
          'Sounds good! Looking forward to chatting with you, Alex.',
          'That sounds great. I\'ll have our team sync with you.'
        ]
      },
      {
        id: 'chat-david',
        contactName: 'David Chen',
        contactTitle: 'Engineering Manager at Meta',
        contactAvatar: 'assets/avatar_david.png',
        online: false,
        unread: false,
        messages: [
          { text: 'Hey Alex, are you going to the Silicon Valley Tech Alliance meetup next week?', sender: 'them', time: 'Yesterday' },
          { text: 'Hey David! Yes, I plan to be there. I am looking forward to the panel discussion.', sender: 'me', time: 'Yesterday' }
        ],
        botReplies: [
          'Awesome! Let\'s grab coffee there.',
          'Perfect, see you there!',
          'Great, looking forward to it.'
        ]
      }
    ],

    notifications: [
      {
        id: 'notif-1',
        text: '<span>Sarah Jenkins</span> posted: "Excited to announce that we are launching our next-gen..."',
        avatar: 'assets/avatar_sarah.png',
        type: 'like',
        timestamp: '2 hours ago',
        unread: true
      },
      {
        id: 'notif-2',
        text: '<span>David Chen</span> liked your comment on Stanford Engineering\'s article.',
        avatar: 'assets/avatar_david.png',
        type: 'like',
        timestamp: '5 hours ago',
        unread: true
      },
      {
        id: 'notif-3',
        text: '<span>Elena Rostova</span> sent you a connection request.',
        avatar: 'assets/avatar_elena.png',
        type: 'connect',
        timestamp: '1 day ago',
        unread: true
      },
      {
        id: 'notif-4',
        text: 'Security Alert: New sign-in detected on a Chrome browser from San Francisco, CA.',
        avatar: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22%23915907%22><path d=%22M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z%22/></svg>',
        type: 'system',
        timestamp: '3 days ago',
        unread: false
      }
    ],

    news: [
      { id: 'news-1', title: 'Generative AI reshaping web engines', readers: '43,205 readers' },
      { id: 'news-2', title: 'Tech hiring rebounds in SV', readers: '28,102 readers' },
      { id: 'news-3', title: 'CSS Nesting officially standard', readers: '15,402 readers' },
      { id: 'news-4', title: 'Green coding: The carbon cost of JS', readers: '9,482 readers' },
      { id: 'news-5', title: 'Antigravity releases Agentic OS', readers: '142,504 readers' },
      { id: 'news-6', title: 'Work From Home setups: The best gear', readers: '8,209 readers' }
    ],
    
    currentTheme: 'light',
    activeConversationIndex: 0,
    attachedPostImage: '',
    newsExpanded: false
  };

  // ==========================================
  // 2. DOM Elements Cache
  // ==========================================
  
  // View Switchers
  const navItems = document.querySelectorAll('.nav-menu .nav-item');
  const viewPanels = document.querySelectorAll('.view-panel');
  const logoTrigger = document.getElementById('logo-home-trigger');
  
  // Theme Switching
  const themeSwitcherBtn = document.getElementById('theme-switcher-btn');
  const themeIconLight = themeSwitcherBtn.querySelector('.icon-theme-light');
  const themeIconDark = themeSwitcherBtn.querySelector('.icon-theme-dark');
  
  // Dropdowns
  const meDropdownTrigger = document.getElementById('me-dropdown-trigger');
  const meDropdownMenu = document.getElementById('me-dropdown-menu');
  const sortSelectorBtn = document.getElementById('sort-selector-btn');
  const sortDropdownMenu = document.getElementById('sort-dropdown-menu');
  
  // Messaging Drawer (Bottom Right)
  const bottomMessagingDrawer = document.getElementById('bottom-messaging-drawer');
  const drawerHeaderToggle = document.getElementById('drawer-header-toggle');
  const drawerToggleArrow = document.getElementById('drawer-toggle-arrow');
  const drawerThreadsListBox = document.getElementById('drawer-threads-list-box');
  const drawerActiveThreadPane = document.getElementById('drawer-active-thread-pane');
  const drawerChatBackBtn = document.getElementById('drawer-chat-back-btn');
  const drawerChatContactName = document.getElementById('drawer-chat-contact-name');
  const drawerMessagesScrollBox = document.getElementById('drawer-messages-scroll-box');
  const drawerMessageInput = document.getElementById('drawer-message-input');
  const drawerMessageSendBtn = document.getElementById('drawer-message-send-btn');
  
  // Full Messaging Page
  const fullChatsList = document.getElementById('full-chats-list');
  const fullChatActiveHeader = document.getElementById('full-chat-active-header');
  const fullChatMessagesBox = document.getElementById('full-chat-messages-box');
  const fullChatMessageInput = document.getElementById('full-chat-message-input');
  const fullChatSendBtn = document.getElementById('full-chat-send-btn');
  
  // Feed
  const postsFeedContainer = document.getElementById('posts-feed-container');
  
  // Modals
  const createPostModal = document.getElementById('create-post-modal');
  const openPostModalBtn = document.getElementById('open-post-modal-btn');
  const closePostModalBtn = document.getElementById('close-post-modal-btn');
  const postTextarea = document.getElementById('post-textarea');
  const submitNewPostBtn = document.getElementById('submit-new-post-btn');
  
  // Modal Media attachments
  const composerPhotoBtn = document.getElementById('composer-photo-btn');
  const modalAttachPhotoBtn = document.getElementById('modal-attach-photo-btn');
  const imageUploadModal = document.getElementById('image-upload-modal');
  const closeImageModalBtn = document.getElementById('close-image-modal-btn');
  const cancelImageAttachBtn = document.getElementById('cancel-image-attach-btn');
  const imageOptionCards = document.querySelectorAll('.image-option-card');
  const postImagePreviewBox = document.getElementById('post-image-preview-box');
  const attachedPreviewImg = document.getElementById('attached-preview-img');
  const removeImgAttachBtn = document.getElementById('remove-img-attach-btn');
  
  // Profile Edit Modal
  const editProfileModal = document.getElementById('edit-profile-modal');
  const editProfileTrigger = document.getElementById('edit-profile-trigger');
  const editAboutTrigger = document.getElementById('edit-about-trigger');
  const closeProfileModalBtn = document.getElementById('close-profile-modal-btn');
  const cancelProfileEditBtn = document.getElementById('cancel-profile-edit-btn');
  const saveProfileEditBtn = document.getElementById('save-profile-edit-btn');
  
  // Job Apply Modal
  const jobApplyModal = document.getElementById('job-apply-modal');
  const closeJobApplyModalBtn = document.getElementById('close-job-apply-modal-btn');
  const cancelJobApplyBtn = document.getElementById('cancel-job-apply-btn');
  const submitJobApplyBtn = document.getElementById('submit-job-apply-btn');
  const applyModalJobTitle = document.getElementById('apply-modal-job-title');
  const applyModalJobCompany = document.getElementById('apply-modal-job-company');
  
  // Toast
  const toastNotif = document.getElementById('toast-notif');
  
  // Network
  const pendingInvitationsList = document.getElementById('pending-invitations-list');
  const networkRecommendationsGrid = document.getElementById('network-recommendations-grid');
  
  // Jobs
  const jobsListingsContainer = document.getElementById('jobs-listings-container');
  const jobSearchTitle = document.getElementById('job-search-title');
  const jobSearchLocation = document.getElementById('job-search-location');
  const jobSubmitsBtn = document.getElementById('job-search-submit-btn');
  const filterChips = document.querySelectorAll('.filter-chip');
  
  // Notifications
  const notificationsItemsContainer = document.getElementById('notifications-items-container');
  const markAllNotificationsReadBtn = document.getElementById('mark-all-notifications-read');
  const notifFilterLinks = document.querySelectorAll('.notif-filter-link');
  
  // News
  const newsStoriesContainer = document.getElementById('news-stories-container');
  const newsExpandToggle = document.getElementById('news-expand-toggle');

  // Search Box
  const globalSearchInput = document.getElementById('global-search-input');
  const searchDropdown = document.getElementById('search-dropdown');

  // Global Badges
  const badgeNotifications = document.querySelector('.badge-notifications');
  const badgeNetwork = document.querySelector('.badge-network');
  const badgeMessages = document.querySelector('.badge-messages');

  // ==========================================
  // 3. Helper Functions & UI Builders
  // ==========================================

  // Toast alert launcher
  function showToast(message, type = 'success') {
    toastNotif.querySelector('.toast-message').textContent = message;
    if (type === 'success') {
      toastNotif.style.borderLeftColor = 'var(--status-success)';
    } else {
      toastNotif.style.borderLeftColor = 'var(--status-alert)';
    }
    toastNotif.classList.remove('hidden');
    setTimeout(() => {
      toastNotif.classList.add('hidden');
    }, 3000);
  }

  // Theme Toggler
  function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
  }

  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    state.currentTheme = theme;
    localStorage.setItem('theme', theme);
    if (theme === 'dark') {
      themeIconLight.classList.add('hidden');
      themeIconDark.classList.remove('hidden');
    } else {
      themeIconLight.classList.remove('hidden');
      themeIconDark.classList.add('hidden');
    }
  }

  // Nav badges updates
  function updateGlobalBadges() {
    // Notifications Count
    const unreadNotifs = state.notifications.filter(n => n.unread).length;
    if (unreadNotifs > 0) {
      badgeNotifications.textContent = unreadNotifs;
      badgeNotifications.classList.remove('hidden');
    } else {
      badgeNotifications.classList.add('hidden');
    }

    // Invitations Count
    const unreadInvites = state.invitations.length;
    if (unreadInvites > 0) {
      badgeNetwork.textContent = unreadInvites;
      badgeNetwork.classList.remove('hidden');
    } else {
      badgeNetwork.classList.add('hidden');
    }

    // Unread Messages
    const unreadChats = state.conversations.filter(c => c.unread).length;
    if (unreadChats > 0) {
      badgeMessages.textContent = unreadChats;
      badgeMessages.classList.remove('hidden');
    } else {
      badgeMessages.classList.add('hidden');
    }
  }

  // Update profile details across all views
  function syncProfileData() {
    const fullNames = document.querySelectorAll('.user-fullname');
    const headlines = document.querySelectorAll('.user-headline');
    
    fullNames.forEach(node => {
      node.textContent = `${state.currentUser.firstName} ${state.currentUser.lastName}`;
    });

    headlines.forEach(node => {
      node.textContent = state.currentUser.headline;
    });

    // Profile page details
    const pLoc = document.getElementById('profile-detail-location');
    if (pLoc) {
      pLoc.innerHTML = `${state.currentUser.location} • <a href="#" class="contact-info-link">Contact info</a>`;
    }

    const pAbout = document.getElementById('profile-about-text');
    if (pAbout) {
      pAbout.textContent = state.currentUser.about;
    }

    const pConnCount = document.getElementById('profile-connections-num');
    if (pConnCount) {
      pConnCount.textContent = state.currentUser.connectionsCount;
    }

    const sConnCount = document.getElementById('sidebar-connections-count');
    if (sConnCount) {
      sConnCount.textContent = state.currentUser.connectionsCount;
    }
    
    const networkTotalCount = document.getElementById('network-total-count');
    if (networkTotalCount) {
      networkTotalCount.textContent = state.currentUser.connectionsCount;
    }
  }

  // ==========================================
  // 4. Component Rendering
  // ==========================================

  // Render LinkedIn News stories
  function renderNews() {
    newsStoriesContainer.innerHTML = '';
    const visibleNewsCount = state.newsExpanded ? state.news.length : 3;
    
    const visibleNews = state.news.slice(0, visibleNewsCount);
    visibleNews.forEach(story => {
      const item = document.createElement('li');
      item.className = 'news-item-interactive';
      item.innerHTML = `
        <h4>${story.title}</h4>
        <div class="news-meta">${story.readers}</div>
      `;
      item.addEventListener('click', () => {
        showToast(`Opening article: "${story.title}"`);
      });
      newsStoriesContainer.appendChild(item);
    });

    newsExpandToggle.textContent = state.newsExpanded ? 'Show less ▲' : 'Show more ▼';
  }

  // Render Feed Posts
  function renderFeed(sortType = 'top') {
    postsFeedContainer.innerHTML = '';
    
    let sortedPosts = [...state.posts];
    if (sortType === 'recent') {
      // Simplistic reverse sort for mock simulation
      sortedPosts.reverse();
    }

    sortedPosts.forEach(post => {
      const card = document.createElement('div');
      card.className = 'card post-card';
      
      const hasImage = post.image ? `<div class="post-body-media"><img src="${post.image}" alt="Post media"></div>` : '';
      
      const likeActiveCls = post.likedByUser ? 'active' : '';
      const likeText = post.likedByUser ? 'Liked' : 'Like';
      
      let commentsHTML = '';
      post.comments.forEach(comment => {
        commentsHTML += `
          <div class="comment-item">
            <img src="${comment.commenterAvatar}" alt="Commenter" class="commenter-avatar" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 fill=%22%23ccc%22><circle cx=%2250%22 cy=%2250%22 r=%2250%22/></svg>'">
            <div class="comment-bubble">
              <div class="comment-bubble-header">
                <h5>${comment.commenterName}</h5>
                <span class="comment-time">${comment.timeStr}</span>
              </div>
              <p class="comment-title">${comment.commenterTitle}</p>
              <p class="comment-text">${comment.text}</p>
            </div>
          </div>
        `;
      });

      card.innerHTML = `
        <div class="post-header">
          <div class="post-author-block">
            <img src="${post.authorAvatar}" alt="Author" class="post-author-avatar" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 fill=%22%23ccc%22><circle cx=%2250%22 cy=%2250%22 r=%2250%22/><text x=%2250%25%22 y=%2255%25%22 dominant-baseline=%22middle%22 text-anchor=%22middle%22 font-size=%2240%22 font-family=%22sans-serif%22 fill=%22%23666%22>${post.authorName.charAt(0)}</text></svg>'">
            <div class="author-meta">
              <h4>${post.authorName}</h4>
              <p class="author-title">${post.authorTitle}</p>
              <p class="post-time-row"><span>${post.timeStr}</span></p>
            </div>
          </div>
          <button class="post-dots-menu-btn" title="More options">
            <svg class="icon"><use href="#icon-dots"></use></svg>
          </button>
        </div>
        <div class="post-body">
          <p>${post.content}</p>
        </div>
        ${hasImage}
        <div class="post-social-counts">
          <span class="social-count-likes">
            <span class="likes-thumbs-mini">👍</span>
            <span class="likes-count-node">${post.likes}</span>
          </span>
          <span class="social-count-comments">${post.comments.length} comments</span>
        </div>
        <div class="post-social-actions">
          <button class="social-action-btn like-btn ${likeActiveCls}">
            <svg class="icon"><use href="#icon-like"></use></svg>
            <span>${likeText}</span>
          </button>
          <button class="social-action-btn comment-btn">
            <svg class="icon"><use href="#icon-comment"></use></svg>
            <span>Comment</span>
          </button>
          <button class="social-action-btn">
            <svg class="icon"><use href="#icon-share"></use></svg>
            <span>Share</span>
          </button>
          <button class="social-action-btn">
            <svg class="icon"><use href="#icon-send"></use></svg>
            <span>Send</span>
          </button>
        </div>
        
        <!-- Comments Box (Hidden by default until clicked) -->
        <div class="post-comments-section hidden">
          <div class="comment-input-row">
            <img src="${state.currentUser.avatar}" alt="Commenter" class="commenter-avatar" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 fill=%22%23ccc%22><circle cx=%2250%22 cy=%2250%22 r=%2250%22/></svg>'">
            <div class="comment-input-box">
              <input type="text" class="comment-type-field" placeholder="Add a comment...">
              <button class="comment-submit-inline disabled" disabled>Post</button>
            </div>
          </div>
          <div class="comments-list">
            ${commentsHTML}
          </div>
        </div>
      `;

      // Event Listeners for Post Actions
      const likeBtn = card.querySelector('.like-btn');
      const likesCountNode = card.querySelector('.likes-count-node');
      likeBtn.addEventListener('click', () => {
        post.likedByUser = !post.likedByUser;
        if (post.likedByUser) {
          post.likes++;
          likeBtn.classList.add('active');
          likeBtn.querySelector('span').textContent = 'Liked';
        } else {
          post.likes--;
          likeBtn.classList.remove('active');
          likeBtn.querySelector('span').textContent = 'Like';
        }
        likesCountNode.textContent = post.likes;
      });

      const commentBtn = card.querySelector('.comment-btn');
      const commentsSection = card.querySelector('.post-comments-section');
      commentBtn.addEventListener('click', () => {
        commentsSection.classList.toggle('hidden');
      });

      const commentField = card.querySelector('.comment-type-field');
      const commentSubmit = card.querySelector('.comment-submit-inline');
      const commentsList = card.querySelector('.comments-list');
      const commentsCountNode = card.querySelector('.social-count-comments');

      commentField.addEventListener('input', () => {
        if (commentField.value.trim() !== '') {
          commentSubmit.classList.remove('disabled');
          commentSubmit.disabled = false;
        } else {
          commentSubmit.classList.add('disabled');
          commentSubmit.disabled = true;
        }
      });

      commentSubmit.addEventListener('click', () => {
        const commentText = commentField.value.trim();
        if (commentText === '') return;

        const newComment = {
          commenterName: `${state.currentUser.firstName} ${state.currentUser.lastName}`,
          commenterTitle: state.currentUser.headline,
          commenterAvatar: state.currentUser.avatar,
          text: commentText,
          timeStr: 'now'
        };

        post.comments.push(newComment);
        
        // Append comment DOM
        const commentDiv = document.createElement('div');
        commentDiv.className = 'comment-item';
        commentDiv.innerHTML = `
          <img src="${newComment.commenterAvatar}" alt="Commenter" class="commenter-avatar" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 fill=%22%23ccc%22><circle cx=%2250%22 cy=%2250%22 r=%2250%22/></svg>'">
          <div class="comment-bubble">
            <div class="comment-bubble-header">
              <h5>${newComment.commenterName}</h5>
              <span class="comment-time">${newComment.timeStr}</span>
            </div>
            <p class="comment-title">${newComment.commenterTitle}</p>
            <p class="comment-text">${newComment.text}</p>
          </div>
        `;
        
        commentsList.appendChild(commentDiv);
        commentsCountNode.textContent = `${post.comments.length} comments`;
        
        commentField.value = '';
        commentSubmit.classList.add('disabled');
        commentSubmit.disabled = true;

        showToast('Comment published!');
      });

      postsFeedContainer.appendChild(card);
    });
  }

  // Render My Network
  function renderNetwork() {
    // 1. Render Invitations
    pendingInvitationsList.innerHTML = '';
    
    if (state.invitations.length === 0) {
      pendingInvitationsList.innerHTML = '<p class="empty-state-text" style="padding: 12px; text-align: center; color: var(--text-muted);">No pending invitations</p>';
    }

    state.invitations.forEach(invite => {
      const row = document.createElement('div');
      row.className = 'invitation-row';
      row.innerHTML = `
        <div class="invitation-user">
          <img src="${invite.avatar}" alt="${invite.name}" class="invitation-avatar" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 fill=%22%23ccc%22><circle cx=%2250%22 cy=%2250%22 r=%2250%22/></svg>'">
          <div class="invitation-details">
            <h4>${invite.name}</h4>
            <p>${invite.headline}</p>
            <p style="font-size: 0.68rem; color: var(--text-muted);">${invite.mutual} mutual connections</p>
          </div>
        </div>
        <div class="invitation-actions">
          <button class="btn-ignore">Ignore</button>
          <button class="btn-accept">Accept</button>
        </div>
      `;

      row.querySelector('.btn-ignore').addEventListener('click', () => {
        state.invitations = state.invitations.filter(i => i.id !== invite.id);
        renderNetwork();
        updateGlobalBadges();
        showToast('Invitation declined');
      });

      row.querySelector('.btn-accept').addEventListener('click', () => {
        state.invitations = state.invitations.filter(i => i.id !== invite.id);
        state.currentUser.connectionsCount++;
        syncProfileData();
        renderNetwork();
        updateGlobalBadges();
        showToast(`You are now connected with ${invite.name}!`);

        // Add a system notification
        state.notifications.unshift({
          id: `notif-system-${Date.now()}`,
          text: `You and <span>${invite.name}</span> are now connected. Send a message to congratulate them.`,
          avatar: invite.avatar,
          type: 'connect',
          timestamp: 'now',
          unread: true
        });
        renderNotifications();
      });

      pendingInvitationsList.appendChild(row);
    });

    // 2. Render Grid Recommendations
    networkRecommendationsGrid.innerHTML = '';
    state.recommendations.forEach(rec => {
      const card = document.createElement('div');
      card.className = 'card connect-card';
      card.innerHTML = `
        <button class="connect-card-close" title="Remove recommendation">×</button>
        <div class="connect-banner" style="background-image: url('${rec.banner}'); background-color: var(--accent-light);"></div>
        <div class="connect-avatar-wrapper">
          <img src="${rec.avatar}" alt="${rec.name}" class="connect-avatar" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 fill=%22%23ccc%22><circle cx=%2250%22 cy=%2250%22 r=%2250%22/></svg>'">
        </div>
        <div class="connect-info">
          <h4>${rec.name}</h4>
          <p class="headline">${rec.headline}</p>
          <p class="mutual">🔗 ${rec.mutual} mutual connections</p>
        </div>
        <div class="connect-card-action">
          <button class="btn-connect">Connect</button>
        </div>
      `;

      card.querySelector('.connect-card-close').addEventListener('click', () => {
        state.recommendations = state.recommendations.filter(r => r.id !== rec.id);
        renderNetwork();
      });

      const connectBtn = card.querySelector('.btn-connect');
      connectBtn.addEventListener('click', () => {
        if (connectBtn.textContent === 'Connect') {
          connectBtn.textContent = 'Pending';
          connectBtn.style.color = 'var(--text-secondary)';
          connectBtn.style.borderColor = 'var(--text-secondary)';
          connectBtn.style.backgroundColor = 'transparent';
          showToast(`Connection request sent to ${rec.name}`);
        } else {
          connectBtn.textContent = 'Connect';
          connectBtn.removeAttribute('style');
          showToast(`Request cancelled`);
        }
      });

      networkRecommendationsGrid.appendChild(card);
    });
  }

  // Render Jobs Board
  function renderJobs(titleFilter = '', locationFilter = '', typeFilter = 'all') {
    jobsListingsContainer.innerHTML = '';
    
    let filteredJobs = state.jobs.filter(job => {
      const matchTitle = job.title.toLowerCase().includes(titleFilter.toLowerCase()) || 
                         job.company.toLowerCase().includes(titleFilter.toLowerCase());
      const matchLocation = job.location.toLowerCase().includes(locationFilter.toLowerCase());
      
      let matchType = true;
      if (typeFilter !== 'all') {
        if (typeFilter === 'remote') matchType = job.type === 'remote';
        else if (typeFilter === 'hybrid') matchType = job.type === 'hybrid';
        else if (typeFilter === 'full-time') matchType = job.fullTime;
      }

      return matchTitle && matchLocation && matchType;
    });

    if (filteredJobs.length === 0) {
      jobsListingsContainer.innerHTML = '<p class="empty-state-text" style="padding: 24px; text-align: center; color: var(--text-muted);">No jobs found matching your criteria</p>';
      return;
    }

    filteredJobs.forEach(job => {
      const card = document.createElement('div');
      card.className = 'card job-card-item';
      
      const remoteHybridBadge = job.type === 'remote' ? 'Remote' : (job.type === 'hybrid' ? 'Hybrid' : 'On-site');
      
      card.innerHTML = `
        <div class="job-card-left">
          <div class="job-company-logo">${job.logoText}</div>
          <div class="job-info-details">
            <h4>${job.title}</h4>
            <p class="job-company-name">${job.company}</p>
            <p class="job-company-location">${job.location}</p>
            <span class="job-badge-pill">${remoteHybridBadge}</span>
            <p class="job-posted-time">${job.postedTime}</p>
          </div>
        </div>
        <button class="job-apply-trigger-btn">Easy Apply</button>
      `;

      card.querySelector('.job-apply-trigger-btn').addEventListener('click', (e) => {
        e.stopPropagation();
        openJobApplyModal(job);
      });

      card.addEventListener('click', () => {
        showToast(`Viewing details for ${job.title} at ${job.company}`);
      });

      jobsListingsContainer.appendChild(card);
    });
  }

  // Render Full Messaging Pane & Messaging Drawer (Bottom Corner)
  function renderMessaging() {
    // 1. Render Left Contact list (Full page)
    fullChatsList.innerHTML = '';
    
    // 2. Render Drawer list
    drawerThreadsListBox.innerHTML = '';

    state.conversations.forEach((chat, index) => {
      const lastMsg = chat.messages[chat.messages.length - 1];
      const lastMsgText = lastMsg ? lastMsg.text : 'No messages yet';
      const lastMsgTime = lastMsg ? lastMsg.time : '';
      
      const activeCls = index === state.activeConversationIndex ? 'active' : '';
      const unreadCls = chat.unread ? 'unread' : '';
      const onlineIndicator = chat.online ? '<span class="active-dot"></span>' : '';

      // Main list item HTML
      const mainLi = document.createElement('div');
      mainLi.className = `chat-list-item ${activeCls} ${unreadCls}`;
      mainLi.innerHTML = `
        <div class="chat-item-avatar-wrapper">
          <img src="${chat.contactAvatar}" alt="${chat.contactName}" class="chat-item-avatar" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 fill=%22%23ccc%22><circle cx=%2250%22 cy=%2250%22 r=%2250%22/></svg>'">
          ${onlineIndicator}
        </div>
        <div class="chat-item-details">
          <div class="chat-item-header">
            <h4>${chat.contactName}</h4>
            <span class="chat-item-time">${lastMsgTime}</span>
          </div>
          <p>${lastMsgText}</p>
        </div>
      `;

      mainLi.addEventListener('click', () => {
        chat.unread = false;
        state.activeConversationIndex = index;
        renderMessaging();
        updateGlobalBadges();
      });

      fullChatsList.appendChild(mainLi);

      // Drawer row item HTML
      const drawerLi = document.createElement('div');
      drawerLi.className = 'drawer-chat-item';
      drawerLi.innerHTML = `
        <div style="position: relative;">
          <img src="${chat.contactAvatar}" alt="${chat.contactName}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 fill=%22%23ccc%22><circle cx=%2250%22 cy=%2250%22 r=%2250%22/></svg>'">
          ${onlineIndicator}
        </div>
        <div class="drawer-chat-info">
          <h5>${chat.contactName}</h5>
          <p>${lastMsgText}</p>
        </div>
      `;

      drawerLi.addEventListener('click', () => {
        chat.unread = false;
        state.activeConversationIndex = index;
        openDrawerChat(chat);
        updateGlobalBadges();
      });

      drawerThreadsListBox.appendChild(drawerLi);
    });

    // 3. Render Active Thread (Full Page)
    const activeChat = state.conversations[state.activeConversationIndex];
    if (activeChat) {
      fullChatActiveHeader.innerHTML = `
        <div class="active-contact-title">
          <h4>${activeChat.contactName}</h4>
          <p>${activeChat.contactTitle}</p>
        </div>
        <button class="btn-outline-circle" title="Chat details">ℹ️</button>
      `;

      fullChatMessagesBox.innerHTML = '';
      activeChat.messages.forEach(msg => {
        const sentCls = msg.sender === 'me' ? 'sent' : '';
        const bubble = document.createElement('div');
        bubble.className = `message-bubble-group ${sentCls}`;
        
        const avatarSrc = msg.sender === 'me' ? state.currentUser.avatar : activeChat.contactAvatar;
        
        bubble.innerHTML = `
          <img src="${avatarSrc}" alt="Avatar" class="msg-bubble-avatar" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 fill=%22%23ccc%22><circle cx=%2250%22 cy=%2250%22 r=%2250%22/></svg>'">
          <div class="message-bubble-content">
            <p class="msg-text">${msg.text}</p>
            <div class="msg-time">${msg.time}</div>
          </div>
        `;
        fullChatMessagesBox.appendChild(bubble);
      });
      
      // Auto Scroll
      fullChatMessagesBox.scrollTop = fullChatMessagesBox.scrollHeight;
    }
  }

  // Handle Bottom Drawer message view swapping
  function openDrawerChat(chat) {
    drawerThreadsListBox.classList.add('hidden');
    drawerActiveThreadPane.classList.remove('hidden');
    drawerChatContactName.textContent = chat.contactName;

    // Expand drawer if collapsed
    bottomMessagingDrawer.classList.remove('collapsed');
    bottomMessagingDrawer.classList.add('expanded');
    drawerToggleArrow.textContent = '▼';

    renderDrawerMessages(chat);
  }

  function renderDrawerMessages(chat) {
    drawerMessagesScrollBox.innerHTML = '';
    chat.messages.forEach(msg => {
      const sentCls = msg.sender === 'me' ? 'sent' : '';
      const bubble = document.createElement('div');
      bubble.className = `drawer-msg-bubble ${sentCls}`;
      bubble.textContent = msg.text;
      drawerMessagesScrollBox.appendChild(bubble);
    });

    drawerMessagesScrollBox.scrollTop = drawerMessagesScrollBox.scrollHeight;
  }

  // Bot response simulator
  function simulateBotReply(chat, isDrawer = false) {
    setTimeout(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      // Pick a smart reply or default
      const replyText = chat.botReplies.shift() || 'Interesting perspective! I will definitely keep that in mind.';
      
      chat.messages.push({
        text: replyText,
        sender: 'them',
        time: timeStr
      });

      renderMessaging();
      
      if (isDrawer) {
        renderDrawerMessages(chat);
      } else {
        // Play notification sound or badge if on another page
        state.notifications.unshift({
          id: `notif-msg-${Date.now()}`,
          text: `<span>${chat.contactName}</span> sent you a message: "${replyText.substring(0, 30)}..."`,
          avatar: chat.contactAvatar,
          type: 'system',
          timestamp: 'now',
          unread: true
        });
        renderNotifications();
      }
      
      updateGlobalBadges();
    }, 1500);
  }

  // Render Notifications
  function renderNotifications(filter = 'all') {
    notificationsItemsContainer.innerHTML = '';
    
    let filteredNotifs = state.notifications;
    if (filter === 'my-posts') {
      filteredNotifs = state.notifications.filter(n => n.type === 'like');
    } else if (filter === 'mentions') {
      filteredNotifs = state.notifications.filter(n => n.type === 'connect');
    }

    if (filteredNotifs.length === 0) {
      notificationsItemsContainer.innerHTML = '<p class="empty-state-text" style="padding: 24px; text-align: center; color: var(--text-muted);">No notifications found</p>';
      return;
    }

    filteredNotifs.forEach(notif => {
      const item = document.createElement('div');
      const unreadCls = notif.unread ? 'unread' : '';
      item.className = `notification-item ${unreadCls}`;
      
      let typeBgCls = 'icon-system-bg';
      let typeIcon = '🔔';
      if (notif.type === 'like') {
        typeBgCls = 'icon-like-bg';
        typeIcon = '👍';
      } else if (notif.type === 'connect') {
        typeBgCls = 'icon-connect-bg';
        typeIcon = '👤';
      }

      const avatarHtml = notif.avatar.startsWith('data:') 
        ? `<div class="notif-avatar">${notif.avatar}</div>`
        : `<img src="${notif.avatar}" alt="Sender" class="notif-avatar" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 fill=%22%23ccc%22><circle cx=%2250%22 cy=%2250%22 r=%2250%22/></svg>'">`;

      item.innerHTML = `
        <div class="notif-avatar-wrapper">
          ${avatarHtml}
          <div class="notif-type-icon ${typeBgCls}">${typeIcon}</div>
        </div>
        <div class="notif-content-wrapper">
          <p class="notif-text">${notif.text}</p>
          <p class="notif-timestamp">${notif.timestamp}</p>
        </div>
        <div class="notif-row-action">•••</div>
      `;

      item.addEventListener('click', () => {
        notif.unread = false;
        renderNotifications(filter);
        updateGlobalBadges();
      });

      notificationsItemsContainer.appendChild(item);
    });
  }

  // ==========================================
  // 5. Modals Controllers
  // ==========================================

  // Post Creator Modal
  function openPostModal() {
    createPostModal.classList.remove('hidden');
    postTextarea.focus();
  }

  function closePostModal() {
    createPostModal.classList.add('hidden');
    postTextarea.value = '';
    state.attachedPostImage = '';
    postImagePreviewBox.classList.add('hidden');
    submitNewPostBtn.classList.add('disabled');
    submitNewPostBtn.disabled = true;
  }

  // Edit Profile Modal
  function openEditProfileModal() {
    document.getElementById('input-first-name').value = state.currentUser.firstName;
    document.getElementById('input-last-name').value = state.currentUser.lastName;
    document.getElementById('input-headline').value = state.currentUser.headline;
    document.getElementById('input-location').value = state.currentUser.location;
    document.getElementById('input-about').value = state.currentUser.about;
    
    editProfileModal.classList.remove('hidden');
  }

  function closeEditProfileModal() {
    editProfileModal.classList.add('hidden');
  }

  // Job Apply Modal
  function openJobApplyModal(job) {
    applyModalJobTitle.textContent = `Apply for ${job.title}`;
    applyModalJobCompany.textContent = `${job.company} • ${job.location}`;
    
    jobApplyModal.classList.remove('hidden');
  }

  function closeJobApplyModal() {
    jobApplyModal.classList.add('hidden');
  }

  // ==========================================
  // 6. Navigation / Routing Controller
  // ==========================================

  function navigateTo(target) {
    // 1. Update navigation items active state
    navItems.forEach(item => {
      if (item.getAttribute('data-target') === target) {
        item.classList.add('active');
      } else {
        item.classList.remove('active');
      }
    });

    // 2. Show corresponding panel and hide others
    viewPanels.forEach(panel => {
      if (panel.id === `${target}-view`) {
        panel.classList.remove('hidden');
      } else {
        panel.classList.add('hidden');
      }
    });

    // 3. Load dynamic sub-sections if needed
    if (target === 'feed') {
      renderFeed();
    } else if (target === 'network') {
      renderNetwork();
    } else if (target === 'jobs') {
      renderJobs();
    } else if (target === 'messaging') {
      renderMessaging();
    } else if (target === 'notifications') {
      renderNotifications();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ==========================================
  // 7. Event Listeners Wire-up
  // ==========================================

  // Routing click events
  navItems.forEach(item => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      const target = item.getAttribute('data-target');
      navigateTo(target);
    });
  });

  logoTrigger.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('feed');
  });

  // Me drop-down handlers (view profile)
  const profileTriggers = document.querySelectorAll('[data-target="profile"]');
  profileTriggers.forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo('profile');
      meDropdownMenu.classList.add('hidden');
    });
  });

  // Global theme switcher
  themeSwitcherBtn.addEventListener('click', () => {
    const nextTheme = state.currentTheme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    showToast(`Switched to ${nextTheme} theme`);
  });

  // me avatar profile dropdown menu click toggle
  meDropdownTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    meDropdownMenu.classList.toggle('hidden');
  });

  // Sort dropdown
  sortSelectorBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    sortDropdownMenu.classList.toggle('hidden');
  });

  const sortOptions = document.querySelectorAll('.sort-option');
  sortOptions.forEach(opt => {
    opt.addEventListener('click', (e) => {
      e.preventDefault();
      const sortVal = opt.getAttribute('data-sort');
      
      sortOptions.forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      
      sortSelectorBtn.textContent = `${opt.textContent} ▼`;
      sortDropdownMenu.classList.add('hidden');
      
      renderFeed(sortVal);
    });
  });

  // Hide dropdowns when clicking outside
  document.addEventListener('click', () => {
    meDropdownMenu.classList.add('hidden');
    sortDropdownMenu.classList.add('hidden');
    searchDropdown.classList.add('hidden');
  });

  // Floating Messaging Drawer Toggle (Bottom corner)
  drawerHeaderToggle.addEventListener('click', () => {
    const isCollapsed = bottomMessagingDrawer.classList.contains('collapsed');
    if (isCollapsed) {
      bottomMessagingDrawer.classList.remove('collapsed');
      bottomMessagingDrawer.classList.add('expanded');
      drawerToggleArrow.textContent = '▼';
    } else {
      bottomMessagingDrawer.classList.remove('expanded');
      bottomMessagingDrawer.classList.add('collapsed');
      drawerToggleArrow.textContent = '▲';
    }
  });

  drawerChatBackBtn.addEventListener('click', () => {
    drawerActiveThreadPane.classList.add('hidden');
    drawerThreadsListBox.classList.remove('hidden');
  });

  // Drawer Message sending
  function handleDrawerSend() {
    const text = drawerMessageInput.value.trim();
    if (text === '') return;

    const chat = state.conversations[state.activeConversationIndex];
    chat.messages.push({
      text: text,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    drawerMessageInput.value = '';
    renderDrawerMessages(chat);
    renderMessaging(); // Sync full page view if visible

    // Trigger bot reply
    simulateBotReply(chat, true);
  }

  drawerMessageSendBtn.addEventListener('click', handleDrawerSend);
  drawerMessageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleDrawerSend();
  });

  // Full Messaging Page sending
  function handleFullSend() {
    const text = fullChatMessageInput.value.trim();
    if (text === '') return;

    const chat = state.conversations[state.activeConversationIndex];
    chat.messages.push({
      text: text,
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    fullChatMessageInput.value = '';
    renderMessaging();

    // Trigger bot reply
    simulateBotReply(chat, false);
  }

  fullChatSendBtn.addEventListener('click', handleFullSend);
  fullChatMessageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleFullSend();
    }
  });

  // News expansion
  newsExpandToggle.addEventListener('click', () => {
    state.newsExpanded = !state.newsExpanded;
    renderNews();
  });

  // Modal event wireups
  openPostModalBtn.addEventListener('click', openPostModal);
  closePostModalBtn.addEventListener('click', closePostModal);
  
  postTextarea.addEventListener('input', () => {
    if (postTextarea.value.trim() !== '') {
      submitNewPostBtn.classList.remove('disabled');
      submitNewPostBtn.disabled = false;
    } else {
      submitNewPostBtn.classList.add('disabled');
      submitNewPostBtn.disabled = true;
    }
  });

  // Media Attachment trigger in composer modal
  composerPhotoBtn.addEventListener('click', () => {
    imageUploadModal.classList.remove('hidden');
  });

  modalAttachPhotoBtn.addEventListener('click', () => {
    imageUploadModal.classList.remove('hidden');
  });

  closeImageModalBtn.addEventListener('click', () => {
    imageUploadModal.classList.add('hidden');
  });

  cancelImageAttachBtn.addEventListener('click', () => {
    imageUploadModal.classList.add('hidden');
  });

  imageOptionCards.forEach(card => {
    card.addEventListener('click', () => {
      const imgPath = card.getAttribute('data-img-path');
      state.attachedPostImage = imgPath;
      
      attachedPreviewImg.src = imgPath;
      postImagePreviewBox.classList.remove('hidden');
      
      // Auto enable submit if text or image is present
      submitNewPostBtn.classList.remove('disabled');
      submitNewPostBtn.disabled = false;
      
      imageUploadModal.classList.add('hidden');
    });
  });

  removeImgAttachBtn.addEventListener('click', () => {
    state.attachedPostImage = '';
    postImagePreviewBox.classList.add('hidden');
    if (postTextarea.value.trim() === '') {
      submitNewPostBtn.classList.add('disabled');
      submitNewPostBtn.disabled = true;
    }
  });

  // Submit Post
  submitNewPostBtn.addEventListener('click', () => {
    const text = postTextarea.value.trim();
    if (text === '' && state.attachedPostImage === '') return;

    const newPost = {
      id: `post-${Date.now()}`,
      authorName: `${state.currentUser.firstName} ${state.currentUser.lastName}`,
      authorTitle: state.currentUser.headline,
      authorAvatar: state.currentUser.avatar,
      timeStr: 'now • 🌐',
      content: text,
      image: state.attachedPostImage,
      likes: 0,
      likedByUser: false,
      comments: []
    };

    state.posts.unshift(newPost);
    renderFeed();
    closePostModal();
    showToast('Post published successfully!');
  });

  // Profile Edit modal
  editProfileTrigger.addEventListener('click', openEditProfileModal);
  if (editAboutTrigger) editAboutTrigger.addEventListener('click', openEditProfileModal);
  closeProfileModalBtn.addEventListener('click', closeEditProfileModal);
  cancelProfileEditBtn.addEventListener('click', closeEditProfileModal);
  
  saveProfileEditBtn.addEventListener('click', () => {
    const fName = document.getElementById('input-first-name').value.trim();
    const lName = document.getElementById('input-last-name').value.trim();
    const headline = document.getElementById('input-headline').value.trim();
    const location = document.getElementById('input-location').value.trim();
    const about = document.getElementById('input-about').value.trim();

    if (fName === '' || lName === '' || headline === '' || location === '') {
      showToast('Please fill all required fields.', 'error');
      return;
    }

    state.currentUser.firstName = fName;
    state.currentUser.lastName = lName;
    state.currentUser.headline = headline;
    state.currentUser.location = location;
    state.currentUser.about = about;

    syncProfileData();
    closeEditProfileModal();
    showToast('Intro details updated!');
  });

  // Open To Work close badge
  const otwCloseBtn = document.querySelector('.otw-close-btn');
  const otwPanel = document.getElementById('open-to-work-panel');
  if (otwCloseBtn && otwPanel) {
    otwCloseBtn.addEventListener('click', () => {
      otwPanel.style.display = 'none';
      showToast('Open to work section hidden');
    });
  }

  // Job Apply modal controls
  closeJobApplyModalBtn.addEventListener('click', closeJobApplyModal);
  cancelJobApplyBtn.addEventListener('click', closeJobApplyModal);
  
  document.getElementById('job-apply-form').addEventListener('submit', (e) => {
    e.preventDefault();
  });

  submitJobApplyBtn.addEventListener('click', () => {
    const appName = document.getElementById('apply-name').value.trim();
    const appEmail = document.getElementById('apply-email').value.trim();
    
    if (appName === '' || appEmail === '') {
      showToast('Please fill in your name and email.', 'error');
      return;
    }

    closeJobApplyModal();
    showToast('Application submitted successfully!');
  });

  // Endorse Skill button toggles
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('endorse-btn') || e.target.closest('.endorse-btn')) {
      const btn = e.target.classList.contains('endorse-btn') ? e.target : e.target.closest('.endorse-btn');
      const countSpan = btn.querySelector('.endorse-count');
      let count = parseInt(countSpan.textContent);
      
      const isEndorsed = btn.classList.contains('endorsed');
      if (isEndorsed) {
        count--;
        btn.classList.remove('endorsed');
        btn.style.backgroundColor = 'var(--accent-light)';
        btn.style.color = 'var(--text-link)';
      } else {
        count++;
        btn.classList.add('endorsed');
        btn.style.backgroundColor = 'var(--accent-color)';
        btn.style.color = 'white';
      }
      countSpan.textContent = count;
    }
  });

  // Mark all notifications read
  markAllNotificationsReadBtn.addEventListener('click', () => {
    state.notifications.forEach(n => n.unread = false);
    renderNotifications();
    updateGlobalBadges();
    showToast('All notifications marked as read.');
  });

  // Notifications filtering
  notifFilterLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      notifFilterLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
      const filter = link.getAttribute('data-filter');
      renderNotifications(filter);
    });
  });

  // Global search filtering
  globalSearchInput.addEventListener('input', () => {
    const query = globalSearchInput.value.trim().toLowerCase();
    if (query === '') {
      searchDropdown.classList.add('hidden');
      return;
    }

    searchDropdown.innerHTML = '';
    let matches = [];

    // Search users
    const users = [
      { name: 'Sarah Jenkins', title: 'VP of Product at Google', avatar: 'assets/avatar_sarah.png', type: 'profile' },
      { name: 'David Chen', title: 'Engineering Manager at Meta', avatar: 'assets/avatar_david.png', type: 'profile' },
      { name: 'Elena Rostova', title: 'AI Research Scientist at OpenAI', avatar: 'assets/avatar_elena.png', type: 'profile' },
      { name: 'Stanford Engineering', title: 'University', avatar: 'assets/avatar_stanford.png', type: 'profile' }
    ];

    users.forEach(u => {
      if (u.name.toLowerCase().includes(query) || u.title.toLowerCase().includes(query)) {
        matches.push(u);
      }
    });

    // Search jobs
    state.jobs.forEach(j => {
      if (j.title.toLowerCase().includes(query) || j.company.toLowerCase().includes(query)) {
        matches.push({
          name: j.title,
          title: `Job at ${j.company} (${j.location})`,
          avatar: 'data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22%230a66c2%22><path d=%22M17 6V4a2 2 0 0 0-2-2H9a2 2 0 0 0-2 2v2H2v13a3 3 0 0 0 3 3h14a3 3 0 0 0 3-3V6h-5z%22/></svg>',
          type: 'job'
        });
      }
    });

    if (matches.length === 0) {
      searchDropdown.innerHTML = '<p style="padding: 12px; color: var(--text-muted); font-size: 0.8rem; text-align: center;">No matches found</p>';
    } else {
      matches.slice(0, 5).forEach(m => {
        const item = document.createElement('div');
        item.className = 'search-result-item';
        item.innerHTML = `
          <img src="${m.avatar}" alt="${m.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22 fill=%22%23ccc%22><circle cx=%2250%22 cy=%2250%22 r=%2250%22/></svg>'">
          <div class="result-info">
            <h5>${m.name}</h5>
            <p>${m.title}</p>
          </div>
        `;
        item.addEventListener('click', () => {
          globalSearchInput.value = '';
          searchDropdown.classList.add('hidden');
          if (m.type === 'profile') {
            // Find chat with this person or browse profile
            navigateTo('messaging');
            const chatIndex = state.conversations.findIndex(c => c.contactName === m.name);
            if (chatIndex !== -1) {
              state.activeConversationIndex = chatIndex;
              renderMessaging();
            }
          } else {
            navigateTo('jobs');
            jobSearchTitle.value = m.name;
            renderJobs(m.name);
          }
        });
        searchDropdown.appendChild(item);
      });
    }

    searchDropdown.classList.remove('hidden');
  });

  // Jobs filtering input listeners
  jobSubmitsBtn.addEventListener('click', () => {
    const titleVal = jobSearchTitle.value.trim();
    const locVal = jobSearchLocation.value.trim();
    
    // Find active chip filter
    let typeVal = 'all';
    filterChips.forEach(chip => {
      if (chip.classList.contains('active')) {
        typeVal = chip.getAttribute('data-filter');
      }
    });

    renderJobs(titleVal, locVal, typeVal);
  });

  filterChips.forEach(chip => {
    chip.addEventListener('click', () => {
      filterChips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      
      const titleVal = jobSearchTitle.value.trim();
      const locVal = jobSearchLocation.value.trim();
      const typeVal = chip.getAttribute('data-filter');
      
      renderJobs(titleVal, locVal, typeVal);
    });
  });

  // Prevent dropdown closing when clicking search input
  globalSearchInput.addEventListener('click', (e) => {
    e.stopPropagation();
    if (globalSearchInput.value.trim() !== '') {
      searchDropdown.classList.remove('hidden');
    }
  });


  // ==========================================
  // 8. Application Bootstrap
  // ==========================================
  
  initTheme();
  syncProfileData();
  renderNews();
  renderFeed();
  renderMessaging();
  updateGlobalBadges();

});
