import { useState } from "react";

export default function App() {
  const [students, setStudents] = useState([
    { name: "Sathya", marks: 85 },
    { name: "Nikhil", marks: 72 },
    { name: "Alice", marks: 90 },
    { name: "Bob", marks: 60 },
  ]);

  const [filter, setFilter] = useState("");
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState("asc");

  const [newName, setNewName] = useState("");
  const [newMarks, setNewMarks] = useState("");

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("asc");
    }
  };

  const sortedData = [...students].sort((a, b) => {
    if (!sortField) return 0;

    let x = a[sortField];
    let y = b[sortField];

    if (typeof x === "string") x = x.toLowerCase();
    if (typeof y === "string") y = y.toLowerCase();

    if (x < y) return sortOrder === "asc" ? -1 : 1;
    if (x > y) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  const filteredData = sortedData.filter((s) =>
    s.name.toLowerCase().includes(filter.toLowerCase())
  );

  const addStudent = () => {
    if (!newName || !newMarks) return;

    setStudents([...students, { name: newName, marks: Number(newMarks) }]);
    setNewName("");
    setNewMarks("");
  };

  return (
    <div className="p-6 flex flex-col gap-6 items-center w-full min-h-screen bg-gray-100">
      <div className="w-full max-w-3xl bg-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Student Marks Table
        </h1>

        {/* Filter */}
        <input
          type="text"
          placeholder="Filter by name..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="w-full p-2 border rounded mb-4"
        />

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-200">
                <th
                  className="p-3 cursor-pointer"
                  onClick={() => handleSort("name")}
                >
                  Name{" "}
                  {sortField === "name" ? (sortOrder === "asc" ? "▲" : "▼") : ""}
                </th>
                <th
                  className="p-3 cursor-pointer"
                  onClick={() => handleSort("marks")}
                >
                  Marks{" "}
                  {sortField === "marks"
                    ? sortOrder === "asc"
                      ? "▲"
                      : "▼"
                    : ""}
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredData.map((s, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="p-3 text-center">{s.name}</td>
                  <td className="p-3 text-center">{s.marks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add new student */}
        <div className="flex gap-3 mt-4">
          <input
            type="text"
            placeholder="Name"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            className="p-2 border rounded w-full"
          />

          <input
            type="number"
            placeholder="Marks"
            value={newMarks}
            onChange={(e) => setNewMarks(e.target.value)}
            className="p-2 border rounded w-full"
          />

          <button onClick={addStudent} className="px-4 py-2 bg-blue-600 text-white rounded">
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
