import TodoItem from "./components/TodoItem";
import "./App.css";
import { useContext, useMemo, useRef, useState } from "react";
import Sidebar from "./components/Sidebar";
import FilterPanel from "./components/FilterPanel";
import { AppContext } from "./context/AppProvider";

function App() {
  const [todoList, setTodoList] = useState([
    {
      id: 1,
      name: "Đi học thêm",
      isImportance: false,
      isCompleted: true,
      isDeleted: false,
      category: "personal",
    },
    {
      id: 2,
      name: "Học bài",
      isImportance: true,
      isCompleted: false,
      isDeleted: false,
      category: "personal",
    },
    {
      id: 3,
      name: "Đi làm",
      isImportance: false,
      isCompleted: false,
      isDeleted: false,
      category: "travel",
    },
  ]);
  const inputRef = useRef(null);
  const [showSidebar, setShowSidebar] = useState(false);
  const [activeTodoItemId, setActiveTodoItemId] = useState();
  const [activeItemId, setActiveItemId] = useState("all");
  const [inputPanel, setInputPanel] = useState("");
  const { selectedCategoryId } = useContext(AppContext);

  const activeTodoItem = todoList.find((todo) => todo.id === activeTodoItemId);

  function handleClearInput() {
    inputRef.current.value = "";
  }

  function handleCompleteCheckbox(id) {
    const newTodoList = todoList.map((todo) => {
      if (todo.id == id) {
        return { ...todo, isCompleted: !todo.isCompleted };
      } else return todo;
    });
    setTodoList(newTodoList);
    // console.log(newTodoList);
  }

  function handleChangeTodoItem(newTodo) {
    const newTodoList = todoList.map((todo) => {
      if (todo.id === newTodo.id) return newTodo;
      else return todo;
    });

    setTodoList(newTodoList);
    // console.log(newTodoList)
  }

  function handleShowSidebar(todoId) {
    setShowSidebar(true);
    setActiveTodoItemId(todoId);
    console.log(todoId);
  }

  function handleHiddenSidebar() {
    setShowSidebar(false);
  }

  const todos = todoList
    .filter((todo) => {
      if (!selectedCategoryId) return true;
      else if (selectedCategoryId === todo.category) return true;
      else return false;
    })
    .filter((todo) => todo.name.includes(inputPanel))
    .filter((todo) => {
      if (activeItemId === "all") return true;
      if (activeItemId === "important") return todo.isImportance;
      if (activeItemId === "completed") return todo.isCompleted;
      if (activeItemId === "deleted") return todo.isDeleted;
    })
    .map((todo) => {
      return (
        <TodoItem
          id={todo.id}
          name={todo.name}
          key={todo.id}
          isImportance={todo.isImportance}
          isCompleted={todo.isCompleted}
          handleClick={handleCompleteCheckbox}
          handleShowSidebar={handleShowSidebar}
        />
      );
    });

  const counts = useMemo(() => {
    return {
      all: todoList.length,
      important: todoList.filter((todo) => todo.isImportance).length,
      completed: todoList.filter((todo) => todo.isCompleted).length,
      deleted: todoList.filter((todo) => todo.isDeleted).length,
    };
  }, [todoList]);

  const countCategory = useMemo(() => {
    return {
      personal: todoList.filter((todo) => todo.category === "personal").length,
      company: todoList.filter((todo) => todo.category === "company").length,
      travel: todoList.filter((todo) => todo.category === "travel").length,
      idea: todoList.filter((todo) => todo.category === "idea").length,
    };
  }, [todoList]);

  return (
    <div className="container">
      <FilterPanel
        activeItemId={activeItemId}
        setActiveItemId={setActiveItemId}
        inputPanel={inputPanel}
        setInputPanel={setInputPanel}
        counts={counts}
        countCategory={countCategory}
      />
      <div className="main-content">
        <input
          ref={inputRef}
          type="text"
          placeholder="Add new task"
          name="Add new task"
          className="task-input"
          onKeyDown={(e) => {
            const valueInput = e.target.value.trim();
            if (e.key === "Enter" && valueInput !== "") {
              setTodoList([
                ...todoList,
                {
                  id: crypto.randomUUID(),
                  name: e.target.value,
                  isImportance: false,
                  isCompleted: false,
                  isDeleted: false,
                  category: "personal",
                },
              ]);
              handleClearInput();
            }
          }}
        />
        <div>{todos}</div>
        {showSidebar && (
          <Sidebar
            key={activeTodoItemId}
            todoItem={activeTodoItem}
            handleChangeTodoItem={handleChangeTodoItem}
            handleHiddenSidebar={handleHiddenSidebar}
          />
        )}
      </div>
    </div>
  );
}

export default App;
