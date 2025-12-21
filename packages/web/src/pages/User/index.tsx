import { useState } from "react";
import { Table, Button, Form, Input, Space, Popconfirm, message } from "antd";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setCurrentUser,
  setUsers,
  addUser,
  removeUser,
} from "@/store/slices/userSlice";

interface User {
  id: string;
  name: string;
  email: string;
}

export const UserPage = () => {
  const dispatch = useAppDispatch();
  const { currentUser, users } = useAppSelector((state) => state.user);
  const [form] = Form.useForm();
  const [editingId, setEditingId] = useState<string | null>(null);

  // 添加或编辑用户
  const handleAddUser = (values: { name: string; email: string }) => {
    if (editingId) {
      // 编辑用户
      const updatedUsers = users.map((user) =>
        user.id === editingId ? { ...user, ...values } : user
      );
      dispatch(setUsers(updatedUsers));
      message.success("用户已更新");
      setEditingId(null);
    } else {
      // 添加新用户
      const newUser: User = {
        id: Date.now().toString(),
        ...values,
      };
      dispatch(addUser(newUser));
      message.success("用户已添加");
    }
    form.resetFields();
  };

  // 删除用户
  const handleDeleteUser = (id: string) => {
    dispatch(removeUser(id));
    message.success("用户已删除");
  };

  // 编辑用户
  const handleEditUser = (user: User) => {
    setEditingId(user.id);
    form.setFieldsValue(user);
  };

  // 表格列配置
  const columns = [
    {
      title: "姓名",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "邮箱",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "操作",
      key: "action",
      render: (_: unknown, record: User) => (
        <Space size="small">
          <Button
            type="primary"
            size="small"
            onClick={() => {
              handleEditUser(record);
              dispatch(setCurrentUser(record));
            }}
          >
            编辑
          </Button>
          <Popconfirm
            title="确定删除？"
            onConfirm={() => handleDeleteUser(record.id)}
          >
            <Button danger size="small">
              删除
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div>
      <h1>用户管理</h1>

      {/* 当前选中的用户 */}
      {currentUser && (
        <div
          style={{
            marginBottom: "20px",
            padding: "10px",
            backgroundColor: "#f0f2f5",
            borderRadius: "4px",
          }}
        >
          <p>
            <strong>当前选中用户：</strong> {currentUser.name} (
            {currentUser.email})
          </p>
          <Button size="small" onClick={() => dispatch(setCurrentUser(null))}>
            清除选择
          </Button>
        </div>
      )}

      {/* 表单区域 */}
      <Form
        form={form}
        onFinish={handleAddUser}
        layout="inline"
        style={{ marginBottom: "20px" }}
      >
        <Form.Item
          name="name"
          rules={[{ required: true, message: "请输入姓名" }]}
        >
          <Input placeholder="姓名" />
        </Form.Item>
        <Form.Item
          name="email"
          rules={[
            { required: true, message: "请输入邮箱" },
            { type: "email", message: "请输入有效的邮箱" },
          ]}
        >
          <Input placeholder="邮箱" />
        </Form.Item>
        <Form.Item>
          <Button type="primary" htmlType="submit">
            {editingId ? "更新用户" : "添加用户"}
          </Button>
          {editingId && (
            <Button
              style={{ marginLeft: "8px" }}
              onClick={() => {
                setEditingId(null);
                form.resetFields();
              }}
            >
              取消
            </Button>
          )}
        </Form.Item>
      </Form>

      {/* 用户列表表格 */}
      <Table
        columns={columns}
        dataSource={users}
        rowKey="id"
        pagination={{
          pageSize: 10,
        }}
      />
    </div>
  );
};
