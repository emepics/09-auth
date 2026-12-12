import css from "./Footer.module.css";
export default function Footer() {
  return (
    <footer className={css.footer}>
      <div className={css.content}>
        <p>© {new Date().getFullYear()} NoteHub. All rights reserved.</p>
        <div className={css.wrap}>
          <p>Developer: Roman Havryliuk</p>
          <p>
            GitHub:
            <a href="https://github.com/emepics">emepics</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
