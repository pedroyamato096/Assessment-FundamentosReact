import { useState, useEffect } from "react";
import style from "../styles/FetchData.module.css";
import User from "./User";
import Posts from "./Post";
import Comment from "./Comment";

export default function FetchData() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [erro, setErro] = useState(null);

  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingPosts, setLoadingPosts] = useState(true);
  const [loadingComments, setLoadingComments] = useState(true);

  const [clicked, setClicked] = useState(false);
  const [userId, setUserId] = useState("");
  const [userNome, setUserNome] = useState("");
  const [SelectedPostId, setSelectedPostId] = useState("");

  const [postOverlay, setPostOverlay] = useState(false);

  //state que copia os comments para remoção atraves do icone
  const [newComments, setNewComments] = useState(comments);

  useEffect(() => {
    setNewComments(comments);
  }, [comments]);

  const handleClick = (id, nome) => {
    setUserId(id); // guarda o id do usuário clicado
    setClicked(true); // abre o modal de posts
    setUserNome(nome); // guarda o nome do usuario
  };

  const getPostId = (id) => {
    setSelectedPostId(id);
    setPostOverlay(true);
  };

  const closeOverlay = () => {
    setPostOverlay(false);
  };

  const handleDelete = (id) => {
    const confirmar = window.confirm(
      "Tem certeza que quer excluir este comentário?"
    );
    if (confirmar) {
      const dados = newComments.filter((comentario) => comentario.id !== id);
      setNewComments(dados);
    } else {
      alert("ação cancelada");
    }
  };

  useEffect(() => {
    if (clicked) {
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
      document.documentElement.style.overflow = "auto";
    }
  }, [clicked]);

  // Fetch usuários
  useEffect(() => {
    const fetchUsuarios = async () => {
      try {
        const resposta = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );
        if (!resposta.ok) {
          throw new Error("Erro na resposta da API");
        }

        const dados = await resposta.json();
        setUsers(dados);
      } catch (err) {
        setErro(err.message);
        console.error("Erro ao buscar usuários:", err);
      } finally {
        setLoadingUsers(false);
      }
    };
    fetchUsuarios();
  }, []);

  // Fetch posts do usuário
  useEffect(() => {
    if (!userId) return;

    const fetchPosts = async () => {
      try {
        const resposta = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
        );
        if (!resposta.ok) {
          throw new Error("Erro na resposta da API");
        }

        const dados = await resposta.json();
        setPosts(dados);
      } catch (err) {
        setErro(err.message);
        console.error("Erro ao buscar as postagens:", err);
      } finally {
        setLoadingPosts(false);
      }
    };
    fetchPosts();
  }, [userId]);

  //Fetch comments

  if (SelectedPostId) {
  }
  useEffect(() => {
    if (!SelectedPostId) return;

    const fetchComments = async () => {
      setLoadingComments(true);
      try {
        const resposta = await fetch(
          `https://jsonplaceholder.typicode.com/comments?postId=${SelectedPostId}`
        );
        if (!resposta.ok) {
          throw new Error("Erro na resposta da API");
        }

        const dados = await resposta.json();
        setComments(dados);
      } catch (err) {
        setErro(err.message);
        console.error("Erro ao buscar os comentários:", err);
      } finally {
        setLoadingComments(false);
      }
    };

    fetchComments();
  }, [SelectedPostId]);

  if (loadingUsers) {
    return <p>Carregando Usuarios...</p>;
  }

  if (erro) return <p>Erro: {erro}</p>;

  {
    loadingPosts && clicked && <p>Carregando Posts...</p>;
  }
  {
    loadingComments && postOverlay && <p>Carregando Comentários...</p>;
  }

  return (
    <>
      <User userList={users} onSelectUser={handleClick} />

      {clicked && (
        <div className={style.embassado}>
          <Posts
            nameTitle={userNome}
            postsList={posts}
            fctn={getPostId}
            onClose={() => setClicked(false)}
          />
        </div>
      )}

      <div
        className={style.overlayComments}
        style={{ display: postOverlay ? "block" : "none" }}
      >
        <Comment
          commentList={newComments || []}
          onClose={closeOverlay}
          onDelete={handleDelete}
        />
      </div>
    </>
  );
}
