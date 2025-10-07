import { useEffect, useState } from "react";
import { api } from "../api";

type Student = { id: number; name: string };
type Group = { id: number; name: string; members: number[] };

export default function StudentList() {
  const [students, setStudents] = useState<Student[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [selectedGroupId, setSelectedGroupId] = useState<number | null>(null);

  useEffect(() => {
    api.get<Student[]>("/students").then((res) => setStudents(res.data));
    api.get<Group[]>("/groups").then((res) => setGroups(res.data));
  }, []);

  const joinGroup = async (groupId: number, studentId: number) => {
    try {
      const res = await api.put(`/groups/${groupId}/add`, { studentId });
      console.log("Joined:", res.data);
      // 刷新组数据（以看到 members 更新）
      const g = await api.get<Group[]>("/groups");
      setGroups(g.data);
    } catch (e) {
      console.error(e);
      alert("加入失败");
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Students</h2>
      <div style={{ marginBottom: 12 }}>
        <label>选择要加入的组：</label>
        <select
          value={selectedGroupId ?? ""}
          onChange={(e) => setSelectedGroupId(Number(e.target.value))}
        >
          <option value="" disabled>请选择</option>
          {groups.map(g => (
            <option key={g.id} value={g.id}>
              {g.name}（成员数 {g.members.length}）
            </option>
          ))}
        </select>
      </div>

      <ul>
        {students.map(s => (
          <li key={s.id} style={{ marginBottom: 8 }}>
            {s.name}（id: {s.id}）
            <button
              style={{ marginLeft: 8 }}
              disabled={!selectedGroupId}
              onClick={() => selectedGroupId && joinGroup(selectedGroupId, s.id)}
            >
              加入所选组
            </button>
          </li>
        ))}
      </ul>

      <h3>Groups</h3>
      <ul>
        {groups.map(g => (
          <li key={g.id}>
            {g.name}：成员 {g.members.join(", ") || "无"}
          </li>
        ))}
      </ul>
    </div>
  );
}
