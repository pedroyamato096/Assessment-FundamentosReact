import style from "../styles/Comment.module.css";
import { MdDelete } from "react-icons/md";

export default function Comment({ commentList, onClose, onDelete }) {
  const diminuirTxt = (txt, limite) =>
    txt.length > limite ? txt.slice(0, limite) : txt;

  const transformEmail = (email) => {
    let indice;
    for (let i = 0; i < email.length; i++) {
      if (email[i] === "@") {
        indice = i;
        break;
      }
    }
    const newEmail = email.slice(0, indice + 1);
    const emailFormatado = newEmail.slice(-1) + newEmail.slice(0, -1);
    return emailFormatado;
  };

  const cutName = (nome) => {
    const novoNome = nome.split(" ");
    const primeiroNome = novoNome.slice(0, 1);
    const ultimoNome = novoNome[novoNome.length - 1];
    const nomeTransformado = `${primeiroNome} ${ultimoNome}`;
    return nomeTransformado;
  };

  return (
    <section className={style.commentSection}>
      <div className={style.containerButton}>
        <button className={style.backButton} onClick={onClose}>
          Voltar
        </button>
      </div>

      <h2>COMENTÁRIOS NO POST</h2>

      <div className={style.commentContainer}>
        {commentList.map((comment) => (
          <div key={comment.id} className={style.commentCards}>
            <div className={style.fechar} onClick={() => onDelete(comment.id)}>
              <MdDelete size={20} color="black" />
            </div>

            <p>
              <strong>Nome</strong>: {cutName(comment.name)}
            </p>
            <p>
              <strong>Email</strong>: {transformEmail(comment.email)}
            </p>
            <p>
              <strong>Comentário:</strong> {diminuirTxt(comment.body, 140)}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
