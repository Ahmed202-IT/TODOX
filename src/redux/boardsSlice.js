import { createSlice } from "@reduxjs/toolkit";
import data from "../data.json";

/**
 * Redux slice for managing board states, columns, and todos.
 */
const boardsSlice = createSlice({
  name: "boards",
  initialState: data.boards,
  reducers: {
    addBoard: (state, action) => {
      const isActive = state.length > 0 ? false : true;
      const payload = action.payload;
      const board = {
        name: payload.name,
        isActive,
        columns: [],
      };
      board.columns = payload.newColumns;
      state.push(board);
    },
    editBoard: (state, action) => {
      const payload = action.payload;
      const board = state.find((board) => board.isActive);
      board.name = payload.name;
      board.columns = payload.newColumns;
    },
    deleteBoard: (state) => {
      const board = state.find((board) => board.isActive);
      state.splice(state.indexOf(board), 1);
    },
    setBoardActive: (state, action) => {
      state.map((board, index) => {
        index === action.payload.index
          ? (board.isActive = true)
          : (board.isActive = false);
        return board;
      });
    },
    /**
     * Adds a new todo to a specific column.
     */
    addTodo: (state, action) => {
      const { title, status, description, subtasks, newColIndex } =
        action.payload;
      const todo = { title, description, subtasks, status };
      const board = state.find((board) => board.isActive);
      const column = board.columns.find((col, index) => index === newColIndex);
      column.todos.push(todo);
    },
    /**
     * Updates an existing todo's details and potentially its column.
     */
    editTodo: (state, action) => {
      const {
        title,
        status,
        description,
        subtasks,
        prevColIndex,
        newColIndex,
        todoIndex,
      } = action.payload;
      const board = state.find((board) => board.isActive);
      const column = board.columns.find((col, index) => index === prevColIndex);
      const todo = column.todos.find((todo, index) => index === todoIndex);
      todo.title = title;
      todo.status = status;
      todo.description = description;
      todo.subtasks = subtasks;
      if (prevColIndex === newColIndex) return;
      column.todos = column.todos.filter((todo, index) => index !== todoIndex);
      const newCol = board.columns.find((col, index) => index === newColIndex);
      newCol.todos.push(todo);
    },
    /**
     * Handles todo movement between columns via drag and drop.
     */
    dragTodo: (state, action) => {
      const { colIndex, prevColIndex, todoIndex } = action.payload;
      const board = state.find((board) => board.isActive);
      const prevCol = board.columns.find((col, i) => i === prevColIndex);
      const todo = prevCol.todos.splice(todoIndex, 1)[0];
      board.columns.find((col, i) => i === colIndex).todos.push(todo);
    },
    /**
     * Toggles the completion status of a subtodo.
     */
    setSubtodoCompleted: (state, action) => {
      const payload = action.payload;
      const board = state.find((board) => board.isActive);
      const col = board.columns.find((col, i) => i === payload.colIndex);
      const todo = col.todos.find((todo, i) => i === payload.todoIndex);
      const subtask = todo.subtasks.find((subtask, i) => i === payload.index);
      subtask.isCompleted = !subtask.isCompleted;
    },
    setTodoStatus: (state, action) => {
      const payload = action.payload;
      const board = state.find((board) => board.isActive);
      const columns = board.columns;
      const col = columns.find((col, i) => i === payload.colIndex);
      if (payload.colIndex === payload.newColIndex) return;
      const todo = col.todos.find((todo, i) => i === payload.todoIndex);
      todo.status = payload.status;
      col.todos = col.todos.filter((todo, i) => i !== payload.todoIndex);
      const newCol = columns.find((col, i) => i === payload.newColIndex);
      newCol.todos.push(todo);
    },
    deleteTodo: (state, action) => {
      const payload = action.payload;
      const board = state.find((board) => board.isActive);
      const col = board.columns.find((col, i) => i === payload.colIndex);
      col.todos = col.todos.filter((todo, i) => i !== payload.todoIndex);
    },
  },
});

export default boardsSlice;
