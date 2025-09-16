import React, { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import Loading from "./components/Loading";
type Todo = {
  id: number | string;
  name: string;
  completed: boolean;
};
export default function App() {
  const [todo, setTodo] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [newTodo, setNewTodo] = useState("");
  const [modalEdit, setModalEdit] = useState(false);
  const [editTodo, setEditTodo] = useState("");
  const [editingId, setEditingId] = useState<number | string | null>(null);
  const [filter, setFilter] = useState<"all" | "no" | "yes">("all");

  const getAllUser = async () => {
    setLoading(true);
    setFilter("all");
    try {
      const response = await axios.get<Todo[]>("http://localhost:8080/todos");
      setTodo(response.data);
    } catch (error) {
      console.error("Error khi fetch users:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleAddTodo = async (): Promise<void> => {
    if (!newTodo.trim()) return alert("Khong de trong");
    try {
      const response = await axios.post<Todo[]>("http://localhost:8080/todos", {
        name: newTodo,
        completed: false,
      });
      if (response.status === 201) {
        getAllUser();
        setNewTodo("");
      }
    } catch (error) {
      console.log("Error: ", error);
    }
  };
  const handleDelete = async (id: number | string): Promise<void> => {
    const ok = window.confirm("Ban co chac chan muon xoa cong viec nay khong?");
    if (!ok) return;
    try {
      const response = await axios.delete<Todo[]>(
        `http://localhost:8080/todos/${id}`
      );
      if (response.status === 200 || response.status === 204) {
        if (filter === "all") getAllUser();
        else if (filter === "no") displayNo();
        else if (filter === "yes") displayYes();
      }
    } catch (error) {
      console.log("Error: ", error);
    }
  };
  const handleToggle = async (todo: Todo): Promise<void> => {
    try {
      const response = await axios.patch<Todo[]>(
        `http://localhost:8080/todos/${todo.id}`,
        { completed: !todo.completed }
      );
      if (response.status === 200 || response.status === 204) {
        if (filter === "all") getAllUser();
        else if (filter === "no") displayNo();
        else if (filter === "yes") displayYes();
      }
    } catch (error) {
      console.log("Error: ", error);
    }
  };
  const handleEdit = (todo: Todo) => {
    setModalEdit(true);
    setEditTodo(todo.name);
    setEditingId(todo.id);
  };

  const onClose = () => {
    setModalEdit(false);
    setEditTodo("");
    setEditingId(null);
  };

  const onUpdate = async () => {
    if (!editingId || !editTodo.trim()) return alert("Khong de trong");
    try {
      const response = await axios.patch(
        `http://localhost:8080/todos/${editingId}`,
        { name: editTodo }
      );
      if (response.status === 200 || response.status === 204) {
        if (filter === "all") getAllUser();
        else if (filter === "no") displayNo();
        else if (filter === "yes") displayYes();
      }
    } catch (error) {
      console.log("Error: ", error);
    }
    setModalEdit(false);
    setEditTodo("");
    setEditingId(null);
  };
  const displayNo = async (): Promise<void> => {
    setLoading(true);
    setFilter("no");
    try {
      const response = await axios.get<Todo[]>(
        "http://localhost:8080/todos?completed_like=false"
      );
      setTodo(response.data);
    } catch (error) {
      console.error("Error khi fetch users:", error);
    } finally {
      setLoading(false);
    }
  };
  const displayYes = async (): Promise<void> => {
    setLoading(true);
    setFilter("yes");
    try {
      const response = await axios.get<Todo[]>(
        "http://localhost:8080/todos?completed_like=true"
      );
      setTodo(response.data);
    } catch (error) {
      console.error("Error khi fetch users:", error);
    } finally {
      setLoading(false);
    }
  };
  const handleDeleteDone = async () => {
    const ok = window.confirm(
      "Ban co chac chan muon xoa tat ca cong viec hoan thanh?"
    );
    if (!ok) return;
    try {
      const doneTodos = todo.filter((t) => t.completed);
      await Promise.all(
        doneTodos.map((t) =>
          axios.delete(`http://localhost:8080/todos/${t.id}`)
        )
      )
        getAllUser();
    } catch (error) {
      console.error("Error khi xoa cong viec hoan thanh:", error);
    }
  };
  const handleDeleteAll = async () => {
    const ok = window.confirm("Ban co chac chan muon xoa tat ca cong viec?");
    if (!ok) return;
    try {
      await Promise.all(
        todo.map((t) => axios.delete(`http://localhost:8080/todos/${t.id}`))
      );
      getAllUser();
    } catch (error) {
      console.error("Error khi xoa tat ca cong viec:", error);
    }
  };

  useEffect(() => {
    getAllUser();
  }, []);
  return (
    <div className="todo-wrap">
      <div className="todo-box">
        <div className="todo-title">Quan ly cong viec</div>
        {/* Form nhap */}
        <div className="input-section">
          <input
            className="todo-input"
            placeholder="Nhap ten cong viec"
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            // them cong viec khi an enter
            onKeyDown={(e) => e.key === "Enter" && handleAddTodo()}
          />
          <button className="btn-add" onClick={handleAddTodo}>
            Them cong viec
          </button>
        </div>

        {/* Bộ lọc */}
        <div className="filter-section">
          <div className="filter-btns">
            <button
              className="filter-btn"
              style={
                filter === "all"
                  ? {
                      background: "#2563eb",
                      color: "#fff",
                      borderColor: "#2563eb",
                    }
                  : {}
              }
              onClick={getAllUser}
            >
              Tat ca
            </button>
            <button
              className="filter-btn"
              style={
                filter === "yes"
                  ? {
                      background: "#2563eb",
                      color: "#fff",
                      borderColor: "#2563eb",
                    }
                  : {}
              }
              onClick={displayYes}
            >
              Hoan thanh
            </button>
            <button
              className="filter-btn"
              style={
                filter === "no"
                  ? {
                      background: "#2563eb",
                      color: "#fff",
                      borderColor: "#2563eb",
                    }
                  : {}
              }
              onClick={displayNo}
            >
              Dang thuc hien
            </button>
          </div>
        </div>

        {/* Danh sách */}
        {loading ? (
          <Loading></Loading>
        ) : (
          <div className="todo-list">
            {todo.map((t) => (
              <div className="todo-item" key={t.id}>
                <input
                  className="checkbox"
                  type="checkbox"
                  checked={t.completed}
                  onChange={() => handleToggle(t)}
                />
                <span
                  className="todo-name"
                  style={t.completed ? { textDecoration: "line-through" } : {}}
                >
                  {t.name}
                </span>
                <button
                  className="icon-edit"
                  title="Sua"
                  onClick={() => handleEdit(t)}
                >
                  Sua
                </button>
                <button
                  className="icon-delete"
                  title="Xoa"
                  onClick={() => handleDelete(t.id)}
                >
                  Xoa
                </button>
              </div>
            ))}
          </div>
        )}
        {/* Hành động xóa */}
        <div className="action-row">
          <button className="btn-danger" onClick={handleDeleteDone}>
            Xoa cong viec hoan thanh
          </button>
          <button className="btn-danger" onClick={handleDeleteAll}>
            Xoa tat ca cong viec
          </button>
        </div>
      </div>

      <div
        className="modal-overlay"
        style={modalEdit ? { display: "flex" } : { display: "none" }}
      >
        <div className="modal-box">
          <div className="modal-header">
            <div className="modal-title">Sua cong viec</div>
            <button className="modal-close" onClick={onClose}>
              &times;
            </button>
          </div>
          <div className="modal-body">
            <input
              className="modal-input"
              value={editTodo}
              onChange={(e) => setEditTodo(e.target.value)}
              placeholder="Nhap ten cong viec"
            />
          </div>
          <div className="modal-footer">
            <button className="modal-btn cancel" onClick={onClose}>
              Huy
            </button>
            <button className="modal-btn confirm" onClick={onUpdate}>
              Cap nhat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
