import React from "react";

const TodoItem = (props) => {
  // function handleClick() {
  //   alert(props.name);
  // }
  // console.log(props);

  return (
    <div
      className="todo-item"
      onClick={() => props.handleShowSidebar(props.id)}
    >
      <div style={{ display: "flex", gap: 5 }}>
        <input
          type="checkbox"
          checked={props.isCompleted}
          onChange={() => {
            props.handleClick(props.id);
          }}
          onClick={(e) => {
            e.stopPropagation();
          }}
        />
        <p className="todo-item-text">{props.name}</p>
      </div>
      {props.isImportance && <p>⭐</p>}
    </div>
  );
};

export default TodoItem;
