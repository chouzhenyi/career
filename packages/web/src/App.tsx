import "./App.css";
import { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import { Menu } from "antd";
import routes from "./routes/index";

function App() {
  const navigate = useNavigate();
  const [selectedKey, setSelectedKey] = useState(["/"]);

  // 从路由配置生成菜单项
  const menuItems = routes.map((route) => ({
    key: route.path,
    label: route.label,
  }));

  const handleMenuClick = (e: { key: string }) => {
    setSelectedKey([e.key]);
    navigate(e.key);
  };

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      {/* 左侧菜单 */}
      <div style={{ width: 200, borderRight: "1px solid #f0f0f0" }}>
        <Menu
          mode="inline"
          selectedKeys={selectedKey}
          items={menuItems}
          onClick={handleMenuClick}
          style={{ height: "100%", borderRight: 0 }}
        />
      </div>

      {/* 右侧内容 */}
      <div style={{ flex: 1, padding: "20px", overflowY: "auto" }}>
        <Routes>
          {routes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
          ))}
        </Routes>
      </div>
    </div>
  );
}

function AppWrapper() {
  return (
    <Router>
      <App />
    </Router>
  );
}

export default AppWrapper;
