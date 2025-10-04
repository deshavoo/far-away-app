import React, { useState } from "react";
import Logo from "./components/Logo";
import Form from "./components/Form";
import PackingList from "./components/PackingList";
import Stats from "./components/Stats";
export default function App() {
  const [items, setitems] = useState([]);
  function handleAddItems(item) {
    setitems((items) => [...items, item]);
  }
  function handleDeletItem(id) {
    setitems((items) => items.filter((item) => item.id !== id));
  }
  function handleToggleItem(id) {
    setitems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }
  function handleClearItem() {
    const confirmed = window.confirm("are you sure you want delet all items");
    if (confirmed) setitems([]);
  }
  return (
    <div className="app">
      <Logo />
      <Form onAddItems={handleAddItems} />
      <PackingList
        items={items}
        onDeleteItem={handleDeletItem}
        onToggleItems={handleToggleItem}
        handleClearItem={handleClearItem}
      />
      <Stats items={items} />
    </div>
  );
}
