import style from "./app.module.css";
import { Header } from "./components/header";
import { Post } from "./components/post";
import { Sidebar } from "./components/sidebar";
import "./global.css";

export function App() {
  return (
    <div>
      <Header />
      <div className={style.wrapper}>
        <Sidebar />
        <main>
          <Post />
          <Post />
        </main>
      </div>
    </div>
  );
}
