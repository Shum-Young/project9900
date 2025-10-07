from flask import Flask, request, jsonify, abort
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # 开发阶段允许前端跨域访问

# ==== 模拟数据（后面可以换成数据库） ====
students = {
    1: {"id": 1, "name": "Alice"},
    2: {"id": 2, "name": "Bob"},
}
groups = {
    1: {"id": 1, "name": "Group A", "members": []},
    2: {"id": 2, "name": "Group B", "members": []},
}

# ==== 路由 ====

@app.route("/api/health", methods=["GET"])
def health():
    """健康检查"""
    return jsonify({"ok": True})

@app.route("/api/students", methods=["GET"])
def list_students():
    """获取学生列表"""
    return jsonify(list(students.values()))

@app.route("/api/groups", methods=["GET"])
def list_groups():
    """获取小组列表"""
    return jsonify(list(groups.values()))

@app.route("/api/groups/<int:group_id>/add", methods=["PUT"])
def add_student_to_group(group_id):
    """向指定小组添加学生"""
    data = request.get_json(silent=True) or {}
    sid = data.get("studentId")

    # 打印请求内容，方便调试
    print("ADD_REQ", {"group_id": group_id, "data": data, "method": request.method})

    if sid is None:
        abort(400, description="studentId is required")
    if sid not in students:
        abort(404, description="student not found")
    if group_id not in groups:
        abort(404, description="group not found")

    # 加入组
    if sid not in groups[group_id]["members"]:
        groups[group_id]["members"].append(sid)

    return jsonify(groups[group_id])

# ==== 启动服务 ====
if __name__ == "__main__":
    app.run(host="127.0.0.1", port=3902, debug=True)
