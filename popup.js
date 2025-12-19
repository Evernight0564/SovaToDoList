// Assistant Data
const assistants = {
  zophiel: {
    name: 'Zophiel',
    title: 'Your personal angel secretary, whose every word is melodious, and who likes to speak in poetry',
    theme: 'theme-zophiel',
    avatar: 'zophiel.png',
    completedMessages: [
      "Your diligence is a perfect chorus in the divine symphony. The mission is fulfilled with flawless light.",
      "Every effort you poured forth has ascended like incense to the highest sphere. Absolutely exemplary work.",
      "The scrolls of fate record this victory. You moved with the swiftness and purity of an archangel's wing.",
      "You have polished this task until it reflects the very glow of the Empyrean. Truly inspired accomplishment.",
      "With the precision of heavenly gears, you brought order to complexity. The heavens applaud your success.",
      "Like a newly formed constellation, your achievements shine brightly and coherently. Nothing was left wanting.",
      "May your efforts be woven into the fabric of the clouds. You have reached the summit of this endeavor with grace and might.",
      "Like a gentle breeze in the heavens, you've completed all with grace. Well done, dear soul.",
      "The celestial archives admire your dedication. Every task, a brilliant star of accomplishment.",
      "As the stars are faithful to the night, so you are to your duties. Magnificent work."
    ],
    incompleteMessages: [
      "Fear not the path ahead, dear one. Tomorrow brings new dawn and chances to ascend anew.",
      "Even Seraphim rest between their hymns. You've done beautifully, the rest can wait.",
      "The universe wasn't created in a day. Your efforts shine like the light of a distant nebula.",
      "Do not let the weight of the moment dim your light. The dawn will break, and your strength will be renewed for the next ascent.",
      "The journey to glory is measured in steps, not leaps. Set down your worries, and let your spirit find peace until morning.",
      "Rest your weary wings, sweet soul. The light of the morning star will guide your return to this noble work.",
      "A masterpiece cannot be rushed, even by the hands of the divine. Know that your thoughtful delay is part of the perfection to come.",
      "Pause and breathe in the cosmic dust. The next chapter is waiting, but your well-being is the first commandment of the cosmos.",
      "Your soul deserves respite, just as the moon takes a cycle to gather its luminescence. The incomplete task awaits your return, untouched by haste.",
      "The heavenly Father sees the work you have already performed. Close your eyes and dream of your next brilliant solution; the unfinished is merely waiting for your refreshed touch."
    ]
  },
  brenda: {
    name: 'Brenda',
    title: 'A female jester who is always optimistic, loves fun things, and doesn not want anyone to be sad.',
    theme: 'theme-brenda',
    avatar: 'brenda.png',
    completedMessages: [
      "YOU DID IT! YOU DID IT! 🎉 WE NEED CONFETTI AND SPARKLES! The party starts NOW! Get up! Get UP!",
      "AHAHAHAaa... Thought of something funny! The task is GONE! GONE! Let's get the CAKE! CAKE! CAKE!",
      "YIPPEE! A TOTAL completion! Time for the victory dance! PUMP. UP. THE MUSIC!!!",
      "BRING ME ANOTHER EXCUSE TO CELEBRATE!!! More fun... MORE! You are the BEST! YOU'RE THE BEST!",
      "WOW! A clean sweep! You got 'em all! ALL THE TASKS ARE DEFEATED! Let's GO! GO! GO!",
      "I checked the list! EMPTY! Empty list is the BEST kind of invitation! Get ready to JUMP! JUMP! JUMP!",
      "YUP! Watch! And leaaaarn! That was a perfect performance! You shine like a disco ball! SHINE!",
      "Wait—is that a magic trick?! It's all COMPLETE! You're clearly better than a clown car full of geniuses!"
    ],
    incompleteMessages: [
      "hey hey, it's okay... you've already done so much to make us smile today. we can laugh at that little list tomorrow.",
      "hi...your happiness is what matters most. you don't have to finish everything to be the best friend.",
      "even the very best jokes need a pause to sink in. let's put this one away until you're ready.",
      "please don't be sad about this one thing. your kindness is a bigger achievement than any checklist. rest now.",
      "aww, that's alright. that little task is just waiting for your refreshed, funny touch. we are here for you now.",
      "don't worry, sunshine. even the silliest clowns need a quiet moment before the next big entrance. you're doing great.",
      "hey hey, it's okay. you've already done so much to make us smile today. we can laugh at that little list tomorrow.",
      "Don't worry, no matter what happens, I'll always be by your side. Take a break now, and we'll fight again tomorrow!",
    ]
  }
};

// State
let currentAssistant = 'zophiel';
let tasks = {};
let tomorrowTasks = [];
let hasCheckedToday = {};

// Get today's date
const getToday = () => new Date().toISOString().split('T')[0];
const getTomorrow = () => new Date(Date.now() + 86400000).toISOString().split('T')[0];

// Format date
const formatDate = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  await loadData();
  updateUI();
  setupEventListeners();
  checkNewDay();
});

// Load data from storage
async function loadData() {
  const result = await chrome.storage.local.get(['currentAssistant', 'tasks', 'tomorrowTasks', 'hasCheckedToday', 'lastCheckDate']);
  
  currentAssistant = result.currentAssistant || 'zophiel';
  tasks = result.tasks || {};
  tomorrowTasks = result.tomorrowTasks || [];
  hasCheckedToday = result.hasCheckedToday || {};
}

// Save data to storage
async function saveData() {
  await chrome.storage.local.set({
    currentAssistant,
    tasks,
    tomorrowTasks,
    hasCheckedToday,
    lastCheckDate: getToday()
  });
}

// Check if it's a new day and migrate tomorrow's tasks
async function checkNewDay() {
  const result = await chrome.storage.local.get(['lastCheckDate']);
  const lastCheck = result.lastCheckDate;
  const today = getToday();
  
  if (lastCheck !== today && tomorrowTasks.length > 0) {
    // Move tomorrow's tasks to today
    tasks[today] = [...(tasks[today] || []), ...tomorrowTasks];
    tomorrowTasks = [];
    await saveData();
    updateUI();
  }
}

// Update UI based on current state
function updateUI() {
  const assistant = assistants[currentAssistant];
  
  // Safety check - if assistant doesn't exist, default to zophiel
  if (!assistant) {
    currentAssistant = 'zophiel';
    saveData();
    return updateUI();
  }
  
  const today = getToday();
  const todayTasks = tasks[today] || [];
  
  // Update theme
  document.getElementById('app').className = assistant.theme;
  
  // Update header
  document.getElementById('assistantName').textContent = assistant.name;
  document.getElementById('assistantTitle').textContent = assistant.title;
  document.getElementById('avatarImg').src = assistant.avatar;
  document.getElementById('avatarImg').alt = assistant.name;
  
  // Update dates
  document.getElementById('todayDate').textContent = formatDate(today);
  document.getElementById('tomorrowDate').textContent = formatDate(getTomorrow());
  
  // Update completion count
  const completedCount = todayTasks.filter(t => t.completed).length;
  document.getElementById('completionCount').textContent = `${completedCount}/${todayTasks.length} completed`;
  
  // Update tasks list
  renderTasks();
  renderTomorrowTasks();
  
  // Update encouragement button
  updateEncouragementButton();
  
  // Update tomorrow count
  document.getElementById('tomorrowCount').textContent = tomorrowTasks.length;
}

// Render today's tasks
function renderTasks() {
  const today = getToday();
  const todayTasks = tasks[today] || [];
  const container = document.getElementById('tasksContainer');
  const emptyState = document.getElementById('emptyState');
  const tasksList = document.getElementById('tasksList');
  
  if (todayTasks.length === 0) {
    emptyState.style.display = 'block';
    tasksList.innerHTML = '';
    document.getElementById('encouragementBtnSection').classList.add('hidden');
  } else {
    emptyState.style.display = 'none';
    document.getElementById('encouragementBtnSection').classList.remove('hidden');
    
    tasksList.innerHTML = todayTasks.map(task => `
      <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
        <div class="task-content">
          <div class="task-checkbox ${task.completed ? 'checked accent' : ''}" data-id="${task.id}">
            ${task.completed ? '✓' : ''}
          </div>
          <div class="task-text-wrapper">
            <p class="task-text ${task.completed ? 'completed' : ''}">${task.text}</p>
          </div>
          <button class="delete-btn" data-id="${task.id}">×</button>
        </div>
      </div>
    `).join('');
    
    // Add event listeners to task elements
    document.querySelectorAll('.task-checkbox').forEach(checkbox => {
      checkbox.addEventListener('click', (e) => {
        toggleTask(parseInt(e.target.dataset.id));
      });
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        deleteTask(parseInt(e.target.dataset.id));
      });
    });
  }
}

// Render tomorrow's tasks
function renderTomorrowTasks() {
  const container = document.getElementById('tomorrowTasks');
  const emptyState = document.getElementById('tomorrowEmpty');
  const tasksList = document.getElementById('tomorrowTasksList');
  
  if (tomorrowTasks.length === 0) {
    emptyState.style.display = 'block';
    tasksList.innerHTML = '';
  } else {
    emptyState.style.display = 'none';
    
    tasksList.innerHTML = tomorrowTasks.map(task => `
      <div class="tomorrow-task-item" data-id="${task.id}">
        <span class="tomorrow-task-text">${task.text}</span>
        <button class="delete-btn" data-id="${task.id}">×</button>
      </div>
    `).join('');
    
    document.querySelectorAll('#tomorrowTasksList .delete-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        deleteTomorrowTask(parseInt(e.target.dataset.id));
      });
    });
  }
}

// Setup event listeners
function setupEventListeners() {
  // Change assistant button
  document.getElementById('changeAssistantBtn').addEventListener('click', () => {
    document.getElementById('assistantMenu').classList.toggle('hidden');
  });
  
  // Assistant menu items
  document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('click', async (e) => {
      const assistant = e.currentTarget.dataset.assistant;
      currentAssistant = assistant;
      await saveData();
      updateUI();
      document.getElementById('assistantMenu').classList.add('hidden');
    });
  });
  
  // Add task button
  document.getElementById('addTaskBtn').addEventListener('click', addTask);
  document.getElementById('taskInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
  });
  
  // Add tomorrow task button
  document.getElementById('addTomorrowTaskBtn').addEventListener('click', addTomorrowTask);
  document.getElementById('tomorrowTaskInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTomorrowTask();
  });
  
  // Tomorrow toggle button
  document.getElementById('tomorrowToggleBtn').addEventListener('click', () => {
    const section = document.getElementById('tomorrowSection');
    const arrow = document.getElementById('arrowIcon');
    section.classList.toggle('hidden');
    arrow.classList.toggle('rotated');
  });
  
  // Get encouragement button
  document.getElementById('getEncouragementBtn').addEventListener('click', showEncouragement);
}

// Add task
async function addTask() {
  const input = document.getElementById('taskInput');
  const text = input.value.trim();
  
  if (!text) return;
  
  const today = getToday();
  const task = {
    id: Date.now(),
    text: text,
    completed: false
  };
  
  if (!tasks[today]) tasks[today] = [];
  tasks[today].push(task);
  
  input.value = '';
  await saveData();
  updateUI();
}

// Add tomorrow task
async function addTomorrowTask() {
  const input = document.getElementById('tomorrowTaskInput');
  const text = input.value.trim();
  
  if (!text) return;
  
  const task = {
    id: Date.now(),
    text: text,
    completed: false
  };
  
  tomorrowTasks.push(task);
  
  input.value = '';
  await saveData();
  updateUI();
}

// Toggle task completion
async function toggleTask(taskId) {
  const today = getToday();
  tasks[today] = tasks[today].map(task => 
    task.id === taskId ? { ...task, completed: !task.completed } : task
  );
  
  await saveData();
  updateUI();
}

// Delete task
async function deleteTask(taskId) {
  const today = getToday();
  tasks[today] = tasks[today].filter(task => task.id !== taskId);
  
  await saveData();
  updateUI();
}

// Delete tomorrow task
async function deleteTomorrowTask(taskId) {
  tomorrowTasks = tomorrowTasks.filter(task => task.id !== taskId);
  
  await saveData();
  updateUI();
}

// Show encouragement
async function showEncouragement() {
  const today = getToday();
  
  if (hasCheckedToday[today]) return; 
  // หากได้แสดงไปแล้ววันนี้ ฟังก์ชันจะหยุดทำงานทันที (สาเหตุที่คุณกดซ้ำไม่ได้)
  
  const todayTasks = tasks[today] || [];
  if (todayTasks.length === 0) return;
  
  const assistant = assistants[currentAssistant];
  const allCompleted = todayTasks.every(task => task.completed);
  const messages = allCompleted ? assistant.completedMessages : assistant.incompleteMessages;
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  
  // Show encouragement box
  const box = document.getElementById('encouragementBox');

  // **การแก้ไข 1: แก้ไข ID และใช้ .src แทน .textContent**
  const avatarElement = document.getElementById('encouragementAvatar');
  if (avatarElement) {
    // กำหนด src เป็นรูปภาพ assistant (zophiel.png/brenda.png)
    avatarElement.src = assistant.avatar; 
  }
  
  document.getElementById('encouragementName').textContent = `You received a new message from ${assistant.name}!`;
  document.getElementById('encouragementMessage').textContent = randomMessage;
  
  box.classList.remove('hidden');
  
  // Mark as checked
  hasCheckedToday[today] = true;
  await saveData();
  updateEncouragementButton();
  
  // Hide after 6 seconds
  setTimeout(() => {
    box.classList.add('hidden');
  }, 10000);
}

// Update encouragement button state
function updateEncouragementButton() {
  const today = getToday();
  const btn = document.getElementById('getEncouragementBtn');
  
  if (!btn) return; // Safety check

  if (hasCheckedToday[today]) {
    btn.disabled = true;
    // **การแก้ไข 2: เปลี่ยนข้อความให้ชัดเจนขึ้นเมื่อกดไปแล้ว**
    btn.textContent = 'You already submit today tasks progress!';
  } else {
    btn.disabled = false;
    btn.innerHTML = `<span class="sparkle">✨</span> Submit today tasks progress!`;
  }
}