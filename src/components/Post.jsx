import React from "react";
import style from "../styles/Post.module.css";
import { useState, useEffect } from "react";

export default function Posts({ postsList, nameTitle, fctn, onClose }) {
  return (
    <section className={style.sectionPosts}>
      <div className={style.containerButton}>
        <button className={style.backButton} onClick={onClose}>
          Voltar
        </button>
      </div>

      <h2>posts de {nameTitle}</h2>

      <div className={style.modal}>
        {postsList.length > 0 ? (
          postsList.map((post) => (
            <div
              key={post.id}
              className={style.postItem}
              onClick={() => fctn(post.id)}
            >
              <h4>{post.title}</h4>
              <p>{post.body}</p>
            </div>
          ))
        ) : (
          <p>Carregando postagens...</p>
        )}
      </div>
    </section>
  );
}
