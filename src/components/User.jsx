import style from "../styles/User.module.css";
import { MdGridView } from "react-icons/md";
import { MdViewList } from "react-icons/md";
import { useState } from "react";

export default function User({ onSelectUser, userList }) {
  const [listButton, setListButton] = useState(false);
  return (
    <section className={style.sectionUsers}>
      <h2>USUÁRIOS</h2>
      <div className={style.gridOrList}>
        <MdGridView
          size={22}
          color="white"
          onClick={() => setListButton(false)}
        />
        <MdViewList
          size={22}
          color="white"
          onClick={() => setListButton(true)}
        />
      </div>
      <div
        className={style.cardContainer}
        style={{
          gridTemplateColumns: listButton
            ? "1fr"
            : "repeat(auto-fit, minmax(250px, 1fr))",
        }}
      >
        {userList.map((u) => (
          <div
            key={u.id}
            className={style.cardUser}
            onClick={() => onSelectUser(u.id, u.name)}
          >
            <h3>{u.name}</h3>
            <p>{u.company.catchPhrase}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
