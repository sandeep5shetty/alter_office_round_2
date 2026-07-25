"use client";
import Image from "next/image";
import { useEffect } from "react";
import axios from "axios";

export default function Home() {
  const todos = [
    {
      task: "Complete Homework",
      isCompleted: false,
    },
    {
      task: "Practise Coding",
      isCompleted: false,
    },
    {
      task: "Attend Workshop",
      isCompleted: true,
    },
  ];

  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans ">
      <main className="flex flex-1 w-full max-w-3xl flex-col items text-black py-32 px-16 bg-white  sm:items-start">
        <h2 className="text-xl text-black">TODO application</h2>
        <div className="my-20">
          <h3>Todos</h3>
          <div className="todo-container">
            {todos.map((todo) => {
              return `
              ${todo.task} - ${todo.isCompleted} | `;
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
