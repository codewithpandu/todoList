import { useEffect, useState } from "react";
import { supabase } from "../utils/supabase";
import { FaRegTrashAlt } from "react-icons/fa";

function App() {
  const [todoList, setTodoList] = useState([]);
  const [newTodo, setNewTodo] = useState("");
  const [filteredTodo, setFilteredTodo] = useState("all");

  const fetchTodos = async () => {
    const { data, error } = await supabase.from("todolist").select("*");

    if (error) {
      console.log(error);
    } else {
      setTodoList(data);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async () => {
    const newTodoData = {
      name: newTodo,
      isCompleted: false,
    };

    const { data, error } = await supabase
      .from("todolist")
      .insert([newTodoData])
      .select()
      .single();

    if (error) {
      console.log("Error Add Todo".error);
    }

    setTodoList((prev) => [...prev, data]);
    setNewTodo("");
  };

  const handleCompletedTodo = async (id, isCompleted) => {
    const { error } = await supabase
      .from("todolist")
      .update({ isCompleted: !isCompleted })
      .eq("id", id);

    if (error) {
      console.log(error);
    }

    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              isCompleted: !todo.isCompleted,
            }
          : todo,
      ),
    );
  };

  const handleDeleteTodo = async (id) => {
    const { error } = await supabase.from("todolist").delete().eq("id", id);

    if (error) {
      console.log(error);
    }

    setTodoList((prev) => prev.filter((todo) => todo.id !== id));
  };

  let totalTask;

  if (filteredTodo === "all") {
    totalTask = todoList.length;
  } else if (filteredTodo === "active") {
    totalTask = todoList.filter((todo) => !todo.isCompleted).length;
  } else {
    totalTask = todoList.filter((todo) => todo.isCompleted).length;
  }

  return (
    <>
      <div className="w-full max-w-md mx-auto ">
        <div className="p-4 md:my-24">
          <h2 className="text-3xl font-serif text-center font-semibold">
            Daftar Tugas
          </h2>
          <p className="text-center font-sans text-slate-700">
            Catat dan selesaikan target harianmu!
          </p>

          <div className="mt-4">
            <div className="flex gap-2">
              <input
                type="text"
                onChange={(e) => setNewTodo(e.target.value)}
                value={newTodo}
                placeholder="Tugas hari ini.."
                className="rounded-md bg-white/5 px-3 py-1.5 text-base outline-1 -outline-offset-1 outline-indigo-500 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6"
              />

              <button
                onClick={handleAddTodo}
                className="bg-indigo-500 w-full rounded-md text-white hover:bg-indigo-600 font-semibold cursor-pointer"
              >
                + Tugas
              </button>
            </div>

            <div className="mt-4 border p-4 rounded-md">
              <div className="flex items-center justify-between">
                <div className="rounded-3xl p-1 border w-fit flex gap-2">
                  <button
                    onClick={() => setFilteredTodo("all")}
                    className="hover:bg-indigo-500/20 py-1.5 px-2 hover:rounded-3xl focus:bg-indigo-500/20 focus:rounded-3xl"
                  >
                    Semua
                  </button>
                  <button
                    onClick={() => setFilteredTodo("active")}
                    className="hover:bg-indigo-500/20 p-1.5 px-4 hover:rounded-3xl focus:bg-indigo-500/20 focus:rounded-3xl"
                  >
                    Aktif
                  </button>
                  <button
                    onClick={() => setFilteredTodo("done")}
                    className="hover:bg-indigo-500/20 p-1.5 px-2 hover:rounded-3xl focus:bg-indigo-500/20 focus:rounded-3xl"
                  >
                    Selesai
                  </button>
                </div>

                <div>
                  <p>
                    {totalTask} {filteredTodo === "done" ? "Selesai" : "Tugas"}
                  </p>
                </div>
              </div>

              <ul className="mt-4 flex flex-col gap-2">
                {todoList.length === 0 && (
                  <p className="text-center">Tidak ada tugas hari ini</p>
                )}
                {filteredTodo === "all" &&
                  todoList.map((todo) => (
                    <li
                      key={todo.id}
                      className="flex gap-2 bg-indigo-500/10 p-4"
                    >
                      <input
                        type="checkbox"
                        checked={todo.isCompleted}
                        onChange={() =>
                          handleCompletedTodo(todo.id, todo.isCompleted)
                        }
                        className="rounded-full w-5 h-5 border checked:bg-indigo-500 peer-checked:bg-green-500"
                      />
                      <span
                        className={`${todo.isCompleted ? "text-indigo-500" : ""} font-semibold uppercase flex justify-between w-full`}
                      >
                        {todo.name}
                        <button
                          className="cursor-pointer hover:text-red-500"
                          onClick={() => handleDeleteTodo(todo.id)}
                        >
                          <FaRegTrashAlt />
                        </button>
                      </span>
                    </li>
                  ))}

                {filteredTodo === "active" &&
                  todoList
                    .filter((todo) => !todo.isCompleted)
                    .map((todo) => (
                      <li
                        key={todo.id}
                        className="flex gap-2 bg-indigo-500/10 p-4"
                      >
                        <input
                          type="checkbox"
                          checked={todo.isCompleted}
                          onChange={() =>
                            handleCompletedTodo(todo.id, todo.isCompleted)
                          }
                          className="rounded-full w-5 h-5 border checked:bg-indigo-500 peer-checked:bg-green-500"
                        />
                        <span
                          className={`${todo.isCompleted ? "text-indigo-500" : ""} font-semibold uppercase flex justify-between w-full`}
                        >
                          {todo.name}
                          <button
                            className="cursor-pointer hover:text-red-500"
                            onClick={() => handleDeleteTodo(todo.id)}
                          >
                            <FaRegTrashAlt />
                          </button>
                        </span>
                      </li>
                    ))}

                {filteredTodo === "done" &&
                  todoList
                    .filter((todo) => todo.isCompleted)
                    .map((todo) => (
                      <li
                        key={todo.id}
                        className="flex gap-2 bg-indigo-500/10 p-4"
                      >
                        <input
                          type="checkbox"
                          checked={todo.isCompleted}
                          onChange={() =>
                            handleCompletedTodo(todo.id, todo.isCompleted)
                          }
                          className="rounded-full w-5 h-5 border checked:bg-indigo-500 peer-checked:bg-green-500"
                        />
                        <span
                          className={`${todo.isCompleted ? "text-indigo-500" : ""} font-semibold uppercase flex justify-between w-full`}
                        >
                          {todo.name}
                          <button
                            className="cursor-pointer hover:text-red-500"
                            onClick={() => handleDeleteTodo(todo.id)}
                          >
                            <FaRegTrashAlt />
                          </button>
                        </span>
                      </li>
                    ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
