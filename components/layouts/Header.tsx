import Avatar from "../ui/Avatar";
import Notifications from "../ui/Notifications";
import SearchBar from "../ui/SearchBar";

export default function Header() {
  return (
    <header className="header">
      <SearchBar />
      <div className="header__right">
        <Notifications />
        <Avatar />
      </div>
    </header>
  );
}
