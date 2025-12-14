const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

function createTaskElement(taskText) {
    const li = document.createElement('li');
    li.className = 'task-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.addEventListener('change', function() {
        li.classList.toggle('completed');
    });

    const textSpan = document.createElement('span');
    textSpan.className = 'task-text';
    textSpan.textContent = taskText;
    textSpan.contentEditable = false;

    let originalText = taskText;

    textSpan.addEventListener('click', function() {
        if (!li.classList.contains('completed')) {
            textSpan.contentEditable = true;
            textSpan.classList.add('editing');
            textSpan.focus();

            const range = document.createRange();
            range.selectNodeContents(textSpan);
            const selection = window.getSelection();
            selection.removeAllRanges();
            selection.addRange(range);

            originalText = textSpan.textContent;
        }
    });

    textSpan.addEventListener('blur', function() {
        textSpan.contentEditable = false;
        textSpan.classList.remove('editing');

        if (textSpan.textContent.trim() === '') {
            textSpan.textContent = originalText;
        }
    });

    textSpan.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            e.preventDefault();
            textSpan.blur();
        } else if (e.key === 'Escape') {
            textSpan.textContent = originalText;
            textSpan.blur();
        }
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '削除';
    deleteBtn.addEventListener('click', function() {
        li.style.transform = 'translateX(100%)';
        li.style.opacity = '0';
        setTimeout(() => {
            taskList.removeChild(li);
        }, 300);
    });

    li.appendChild(checkbox);
    li.appendChild(textSpan);
    li.appendChild(deleteBtn);

    return li;
}

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === '') {
        taskInput.focus();
        return;
    }

    const taskElement = createTaskElement(taskText);
    taskList.appendChild(taskElement);

    taskInput.value = '';
    taskInput.focus();
}

addBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

taskInput.focus();
