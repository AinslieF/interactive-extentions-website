import { useState, useEffect } from "react";
import data from "../data";
import Card from "../components/Card";
import Button from "../components/Button";
import Header from "../components/Header";

function Home({ theme, toggleTheme }) {
  const [extensionsData, setExtensionsData] = useState(data);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filteredExtensions, setFilteredExtensions] = useState([]);
  const [newExtension, setNewExtension] = useState({ name: "", description: "" });

  function handleFilterChange(status) {
    setFilterStatus(status);
  }

  function toggleExtensionStatus(id) {
    const updated = extensionsData.map((ext) =>
      ext.id === id ? { ...ext, isActive: !ext.isActive } : ext
    );
    setExtensionsData(updated);
  }

  function removeExtension(id) {
    const updated = extensionsData.filter((ext) => ext.id !== id);
    setExtensionsData(updated);
  }

  function addExtension(e) {
    e.preventDefault();
    if (!newExtension.name || !newExtension.description) return;

    const newId = extensionsData.length
      ? Math.max(...extensionsData.map((ext) => ext.id)) + 1
      : 1;
    const newExt = {
      id: newId,
      logo: "/assets/images/logo.svg",
      name: newExtension.name,
      description: newExtension.description,
      isActive: true,
    };
    setExtensionsData([newExt, ...extensionsData]);
    setNewExtension({ name: "", description: "" });
  }

  useEffect(() => {
    if (filterStatus === "active") {
      setFilteredExtensions(extensionsData.filter((ext) => ext.isActive));
    } else if (filterStatus === "inactive") {
      setFilteredExtensions(extensionsData.filter((ext) => !ext.isActive));
    } else {
      setFilteredExtensions(extensionsData);
    }
  }, [filterStatus, extensionsData]);

  return (
    <div className="home-container">
      <Header theme={theme} toggleTheme={toggleTheme} />

      <div className="title-filter-row">
        <h2 className="title">Extensions List</h2>

        <div className="filter-buttons">
          <Button
            label="Active"
            isActive={filterStatus === "active"}
            onClick={() => handleFilterChange("active")}
          />
          <Button
            label="Inactive"
            isActive={filterStatus === "inactive"}
            onClick={() => handleFilterChange("inactive")}
          />
          <Button
            label="Show All"
            isActive={filterStatus === "all"}
            onClick={() => handleFilterChange("all")}
          />
        </div>
      </div>

      {/* Adds Form (Bonus) */}
      <form className="add-form" onSubmit={addExtension}>
        <input
          type="text"
          placeholder="Extension Name"
          value={newExtension.name}
          onChange={(e) =>
            setNewExtension({ ...newExtension, name: e.target.value })
          }
        />
        <input
          type="text"
          placeholder="Extension Description"
          value={newExtension.description}
          onChange={(e) =>
            setNewExtension({ ...newExtension, description: e.target.value })
          }
        />
        <button type="submit">Add Extension</button>
      </form>

      <div className="cards-container">
        {filteredExtensions.map((ext) => (
          <Card
            key={ext.id}
            {...ext}
            onToggle={() => toggleExtensionStatus(ext.id)}
            onRemove={() => removeExtension(ext.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;
