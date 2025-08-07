import { SortableContext, useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import type { Column, Id, Task } from "../types";
import TrashIcon from "./TrashIcon";
import { useMemo, useState } from "react";
import PlusIcon from "./PlusIcon";
import TaskCard from "./TaskCard";

interface ColumnContainerProps {
  column: Column;
  deleteColumn: (id: Id) => void;
  updateColumn: (id: Id, title: string) => void;
  createTask?: (id: Id) => void;
  tasks: Task[];
  deleteTask?: (id: Id) => void;
  updateTask: (id: Id, content: string) => void;
}

export default function ColumnContainer({
  column,
  deleteColumn,
  updateColumn,
  createTask,
  tasks,
  deleteTask,
  updateTask,
}: ColumnContainerProps) {
  const [inEditMode, setInEditMode] = useState(false);

  const tasksIds = useMemo(() => tasks.map((task) => task.id), [tasks]);

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: column.id,
    data: {
      type: "Column",
      column,
    },
    disabled: inEditMode,
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-[#161c22] w-[350px] h-[500px] max-h-[500px] rounded-md flex flex-col opacity-40 border-2 border-rose-500"
      ></div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="bg-[#161c22] w-[350px] h-[500px] max-h-[500px] rounded-md flex flex-col"
    >
      <div
        {...attributes}
        {...listeners}
        onClick={() => setInEditMode(true)}
        className="bg-[#0d1117] text-md h-[60px] cursor-grab rounded-md rounded-b-none p-3 font-bold border-[#161c22] border-4 flex items-center justify-between"
      >
        <div className="flex gap-2">
          <div className="flex items-center justify-center bg-[#161c22] px-2 py-1 text-sm">
            0
          </div>
          {!inEditMode && column.title}
          {inEditMode && (
            <input
              autoFocus
              onBlur={() => setInEditMode(false)}
              value={column.title}
              onChange={(e) => updateColumn(column.id, e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  setInEditMode(false);
                }

                if (e.key === "Escape") {
                  setInEditMode(false);
                }
              }}
            />
          )}
        </div>
        <button
          onClick={() => deleteColumn(column.id)}
          className="stroke-gray-500 transition hover:stroke-white hover:bg-[#161c22] rounded px-1 py-2 cursor-pointer"
        >
          <TrashIcon />
        </button>
      </div>

      <div className="flex flex-grow flex-col gap-4 p-2 overflow-x-hidden overflow-y-auto">
        <SortableContext items={tasksIds}>
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              deleteTask={deleteTask}
              updateTask={updateTask}
            />
          ))}
        </SortableContext>
      </div>

      <button
        className="flex items-center gap-2 border-2 border-[#161c22] rounded-md p-4 border-x-[#161c22] hover:bg-[#0d1117] transition hover:text-red-500 cursor-pointer"
        onClick={() => createTask?.(column.id)}
      >
        <PlusIcon />
        Add task
      </button>
    </div>
  );
}
