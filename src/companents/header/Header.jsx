import { Link } from "react-router-dom"

export const Header = () => {
  return (
    <header className="header">
      <Link to={'/'} className="logo">
        <img src="/src/img/logo/logo.svg" alt="logo" />
        <h1 className="header_logo__text">Abito</h1>
      </Link>

      <div className="header-btns">
        <button className="btn log-in_btn">Вход и регистрация</button>
        <button className="btn add-ad_btn">Подать объявление</button>
      </div>

      <div className="menu">
        <input
          type="checkbox"
          id="burger-checkbox"
          className="burger-checkbox"
        />
        <label for="burger-checkbox" className="burger"></label>
      </div>
    </header>
  );
};
