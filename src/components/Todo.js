import React, { useState } from "react";
import { useSelector } from "react-redux";
import TodoModal from "../modals/TodoModal";

function Todo({ colIndex, todoIndex }) {
  const boards = useSelector((state) => state.boards);
  const board = boards.find((board) => board.isActive === true);
  const columns = board.columns;
  const col = columns.find((col, i) => i === colIndex);
  const todo = col.todos.find((todo, i) => i === todoIndex);
  const [isTodoModalOpen, setIsTodoModalOpen] = useState(false);

  let completed = 0;
  let subtasks = todo.subtasks;
  subtasks.forEach((subtask) => {
    if (subtask.isCompleted) {
      completed++;
    }
  });

  const handleOnDrag = (e) => {
    e.dataTransfer.setData(
      "text",
      JSON.stringify({ todoIndex, prevColIndex: colIndex })
    );
  };

  return (
    <div>
      <div
        onClick={() => {
          setIsTodoModalOpen(true);
        }}
        draggable
        onDragStart={handleOnDrag}
        className=" w-[280px] first:my-5 rounded-lg  bg-white  dark:bg-[#2b2c37] shadow-[#364e7e1a] py-6 px-3 shadow-lg hover:text-[#635fc7] dark:text-white dark:hover:text-[#635fc7] cursor-pointer "
      >
        <p className=" font-bold tracking-wide ">{todo.title}</p>
        <p className=" font-bold text-xs tracking-tighter mt-2 text-gray-500">
          {completed} of {subtasks.length} completed subtodos
        </p>
      </div>
      {isTodoModalOpen && (
        <TodoModal
          colIndex={colIndex}
          todoIndex={todoIndex}
          setIsTodoModalOpen={setIsTodoModalOpen}
        />
      )}
    </div>
  );
}

export default Todo;
