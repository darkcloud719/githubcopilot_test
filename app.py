"""
Update an employee's information.

Args:
    emp_id (int): The ID of the employee to update.

Request JSON Body:
    name (str, optional): The new name of the employee.
    title (str, optional): The new title of the employee.

Returns:
    Response: JSON representation of the updated employee object.
    If the employee does not exist, returns a JSON error message with status code 404.
"""

from flask import Flask, request, jsonify

app = Flask(__name__)

# 模擬員工資料庫 (使用字典儲存員工資料)
employees = {}

@app.route('/employees', methods=['GET'])
def get_employees():
    # 取得所有員工資料
    return jsonify(list(employees.values()))

@app.route('/employee/<int:emp_id>', methods=['GET'])
def get_employee(emp_id):
    # 取得指定 ID 的員工資料
    emp = employees.get(emp_id)
    if emp:
        return jsonify(emp)
    # 若員工不存在，回傳錯誤訊息
    return jsonify({'error': '員工不存在'}), 404

@app.route('/employee', methods=['POST'])
def create_employee():
    # 新增員工
    data = request.json
    emp_id = max(employees.keys(), default=0) + 1  # 自動產生新 ID
    emp = {'id': emp_id, 'name': data.get('name'), 'title': data.get('title')}
    employees[emp_id] = emp
    return jsonify(emp), 201  # 回傳新員工資料及 201 狀態碼

@app.route('/employee/<int:emp_id>', methods=['PUT'])
def update_employee(emp_id):
    # 更新指定 ID 的員工資料
    data = request.json
    emp = employees.get(emp_id)
    if not emp:
        # 若員工不存在，回傳錯誤訊息
        return jsonify({'error': '員工不存在'}), 404
    # 更新員工姓名與職稱（若有提供）
    emp['name'] = data.get('name', emp['name'])
    emp['title'] = data.get('title', emp['title'])
    return jsonify(emp)

@app.route('/employee/<int:emp_id>', methods=['DELETE'])
def delete_employee(emp_id):
    # 刪除指定 ID 的員工
    if emp_id in employees:
        del employees[emp_id]
        return jsonify({'result': '刪除成功'})
    # 若員工不存在，回傳錯誤訊息
    return jsonify({'error': '員工不存在'}), 404

if __name__ == '__main__':
    # 啟動 Flask 應用程式（debug 模式）
    app.run(debug=True)
