import React from "react";
import { useDispatch, useSelector } from "react-redux";
import boardsSlice from "../redux/boardsSlice";

function Subtodo({ index, todoIndex, colIndex }) {
  const dispatch = useDispatch();
  const boards = useSelector((state) => state.boards);
  const board = boards.find((board) => board.isActive === true);
  const col = board.columns.find((col, i) => i === colIndex);
  const todo = col.todos.find((todo, i) => i === todoIndex);
  const subtodo = todo.subtasks.find((subtodo, i) => i === index);
  const checked = subtodo.isCompleted;

  const onChange = (e) => {
    dispatch(
      boardsSlice.actions.setSubtodoCompleted({ index, todoIndex, colIndex })
    );
  };

  return (
    <div className=" w-full flex hover:bg-[#635fc740] dark:hover:bg-[#635fc740] rounded-md relative items-center justify-start dark:bg-[#20212c]  p-3 gap-4  bg-[#f4f7fd]">
      <input
        className=" w-4 h-4  accent-[#635fc7] cursor-pointer "
        type="checkbox"
        checked={checked}
        onChange={onChange}
      />
      <p className={checked && " line-through opacity-30 "}>
        {subtodo.title}
      </p>
    </div>
  );
}

export default Subtodo;
