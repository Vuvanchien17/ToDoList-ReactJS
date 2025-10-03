import React, { useState } from "react";
import "./Sidebar.css";

const CATEGORIES_ITEMS = [
  {
    id: "personal",
    label: "Personal",
  },
  {
    id: "company",
    label: "Company",
  },
  {
    id: "travel",
    label: "Travel",
  },
  {
    id: "idea",
    label: "Idea",
  },
];

const Sidebar = (props) => {
  const data = props.todoItem;
  console.log(data);
  const [name, setName] = useState(data?.name);
  const [isImportance, setIsImportance] = useState(data?.isImportance);
  const [isCompleted, setIsCompleted] = useState(data?.isCompleted);
  const [category, setCategory] = useState(data.category);
  console.log(name);

  function handleSave() {
    const newTodo = {
      ...data,
      name: name,
      isImportance: isImportance,
      isCompleted: isCompleted,
      category: category,
    };
    props.handleChangeTodoItem(newTodo);
    props.handleHiddenSidebar();
  }

  return (
    <div className="sidebar">
      <form className="sb-form">
        <div className="sb-form-field">
          <label htmlFor="sb-name">Todo Name</label>
          <input
            type="text"
            id="sb-name"
            name="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
          />
        </div>
        <div className="sb-form-field">
          <label htmlFor="sb-name">Is Importance?</label>
          <input
            type="checkbox"
            id="sb-name"
            name="name"
            checked={isImportance}
            onChange={() => {
              setIsImportance(!isImportance);
            }}
          />
        </div>
        <div className="sb-form-field">
          <label htmlFor="sb-name">is Completed?</label>
          <input
            type="checkbox"
            id="sb-name"
            name="name"
            checked={isCompleted}
            onChange={() => {
              setIsCompleted(!isCompleted);
            }}
          />
        </div>
        <div className="sb-form-field">
          <label htmlFor="sb-name">Categories</label>
          <select
            name="name"
            id="sb-name"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES_ITEMS.map((category) => {
              return (
                <option
                  value={category.id}
                  key={category.id}
                  onClick={() => {
                    setCategory(category.id);
                  }}
                >
                  {category.label}
                </option>
              );
            })}
          </select>
        </div>
      </form>
      <div className="sb-footer">
        <button onClick={handleSave}>Save</button>
        <button onClick={props.handleHiddenSidebar}>Cancel</button>
      </div>
    </div>
  );
};

export default Sidebar;
