import { useState } from "react";
import type { Id, Task } from "../types";
import TrashIcon from "./TrashIcon";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface TaskCardProps {
  task: Task;
  deleteTask: (id: Id) => void;
  updateTask: (id: Id, content: string) => void;
}

export default function TaskCard({
  task,
  deleteTask,
  updateTask,
}: TaskCardProps) {
  const [isMouseOver, setIsMouseOver] = useState(false);
  const [inEditMode, setInEditMode] = useState(false);

  const {
    setNodeRef,
    attributes,
    listeners,
    transform,
    transition,
    isDragging,
  } = useSortable({
    id: task.id,
    data: {
      type: "Task",
      task,
    },
    disabled: inEditMode,
  });

  const style = {
    transition,
    transform: CSS.Transform.toString(transform),
  };

  const toggleEditMode = () => {
    setInEditMode((prev) => !prev);
    setIsMouseOver(false);
  };

  if (isDragging) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        className="bg-[#0d1117] p-2.5 h-[100px] min-h-[100px] items-center flex text-left rounded-xl transition cursor-grab relative opacity-40 border-2 border-rose-500"
      ></div>
    );
  }

  if (inEditMode) {
    return (
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        className="bg-[#0d1117] p-2.5 h-[100px] min-h-[100px] items-center flex text-left rounded-xl transition hover:ring-2 hover:ring-inset hover:ring-rose-500 cursor-grab relative"
      >
        <textarea
          className="h-[90%] w-full resize-none border-none rounded bg-transparent text-white focus:outline-none"
          value={task.content}
          placeholder="Task content here"
          onBlur={toggleEditMode}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              toggleEditMode();
            }
          }}
          onChange={(e) => updateTask(task.id, e.target.value)}
        ></textarea>
      </div>
    );
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-[#0d1117] p-2.5 h-[100px] min-h-[100px] items-center flex text-left rounded-xl transition hover:ring-2 hover:ring-inset hover:ring-rose-500 cursor-grab relative task"
      onMouseEnter={() => setIsMouseOver(true)}
      onMouseLeave={() => setIsMouseOver(false)}
      onClick={toggleEditMode}
    >
      <p className="my-auto h-[90%] w-full overflow-y-auto overflow-x-hidden whitespace-pre-wrap">
        {task.content}
      </p>
      {isMouseOver && (
        <button
          className="stroke-gray-500 hover:stroke-white transition hover:bg-[#161c22] absolute right-4 top-1/2 translate-y-1/2 rounded cursor-pointer"
          onClick={() => deleteTask?.(task.id)}
        >
          <TrashIcon />
        </button>
      )}
    </div>
  );
}
