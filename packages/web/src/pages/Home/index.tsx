import { Link } from "react-router-dom";

export const HomePage = () => {
  return (
    <div style={{ padding: 12 }}>
      <h2>Home Page</h2>
      <p>Demo 路由</p>
      <ul>
        <li>
          <Link to="/player">打开视频播放器 (H5)</Link>
        </li>
      </ul>
    </div>
  );
};
