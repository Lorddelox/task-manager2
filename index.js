const task = {
    title: "Купить продукты",
    description: "Молоко, хлеб, яйца",
    isCompleted: false,
    createdDate: new Date(),
    completedDate: null
};
let completedTaskCount = 0;
const tasks = [];

const showTask = () => {
    tasks.forEach((task) => {
        console.log(task) // мне для удобства
        for (let key in task) {
            console.log(`${key}: ${task[key]}`) // по условию
        }
    })
}

function setTask(taskName, desc = null) {
    if (!taskName) {
        return console.log("Загаловок задачи не может быть пустым");
    }
    const task = {
        title: taskName,
        description: desc,
        isCompleted: false,
        createdDate: new Date(),
        completedDate: null
    }
    tasks.push(task)
    console.log("Таска создана!", task)
}

function completeTask(index) {
    if (typeof index !== 'number' || index < 0) {
        return console.log("Некорректный индекс");
    }
    if (index >= tasks.length) {
        return console.log("Задачи с таким индексом не существует");
    }
    const task = tasks[index];
    task.isCompleted = true;
    task.completedDate = new Date();
    completedTaskCount += 1;
    console.log("Таска выполнена!", tasks[index])
}

const deleteTask = (index) => {
    if (typeof index !== 'number' || index < 0) {
        return console.log("Некорректный индекс");
    }
    if (index >= tasks.length) {
        return console.log("Задачи с таким индексом не существует");
    }
    if (tasks[index] && tasks[index].isCompleted === false) {
        const toDelete = confirm('Таска еще не выполнена, удалить?');
        if (!toDelete) {
            return console.log("Удаление отменено");
        }
    }
    console.log("Таска удлаена", tasks[index])
    tasks.splice(index, 1);
}

function clearTasks() {
    console.log("Очищаем задачи")
    tasks.forEach(() => {
        tasks.pop()
    })
    console.log("Задачи очищены")
}
setTask("Купить продукты", "Молоко, хлеб, яйца");
deleteTask(0);
