import "./App.css";
import { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { Menu, Drawer, Button } from "antd";
import routes from "./routes/index";

function App() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedKey, setSelectedKey] = useState([location.pathname || "/"]);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const handler = (e: MediaQueryListEvent | MediaQueryList) =>
      setIsMobile((e as any).matches);
    setIsMobile(mq.matches);
    if (mq.addEventListener) mq.addEventListener("change", handler);
    else mq.addListener(handler as any);
    return () => {
      if (mq.removeEventListener)
        mq.removeEventListener("change", handler as any);
      else mq.removeListener(handler as any);
    };
  }, []);

  useEffect(() => {
    setSelectedKey([location.pathname]);
  }, [location]);

  // 从路由配置生成菜单项
  const menuItems = routes.map((route) => ({
    key: route.path,
    label: route.label,
  }));

  const handleMenuClick = (e: { key: string }) => {
    setSelectedKey([e.key]);
    navigate(e.key);
    if (isMobile) setDrawerVisible(false);
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        flexDirection: isMobile ? "column" : "row",
      }}
    >
      {isMobile ? (
        <>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: 8,
              borderBottom: "1px solid #f0f0f0",
            }}
          >
            <div style={{ fontWeight: 600 }}>菜单</div>
            <Button type="text" onClick={() => setDrawerVisible(true)}>
              ≡
            </Button>
          </div>

          <Drawer
            placement="left"
            onClose={() => setDrawerVisible(false)}
            open={drawerVisible}
            bodyStyle={{ padding: 0 }}
          >
            <Menu
              mode="inline"
              selectedKeys={selectedKey}
              items={menuItems}
              onClick={handleMenuClick}
              style={{ height: "100%", borderRight: 0 }}
            />
          </Drawer>

          <div style={{ flex: 1, padding: "12px", overflowY: "auto" }}>
            <Routes>
              {routes.map((route, index) => (
                <Route key={index} path={route.path} element={route.element} />
              ))}
            </Routes>
          </div>
        </>
      ) : (
        <>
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
        </>
      )}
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
