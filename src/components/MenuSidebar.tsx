import { type MenuItem } from "../models/Menu";
import { Link } from "react-router-dom";
import "./menu.css";

interface Props {
  menu: MenuItem[];
}

const MenuSidebar = ({ menu }: Props) => {
  return (
    <aside className="sidebar">
      <h3 className="sidebar-title">Menú</h3>

      {menu.map((modulo) => (
        <div key={modulo.id} className="menu-section">
          <div className="menu-section-title">
            {modulo.label}
          </div>

          {modulo.items?.map((sub) => (
            <div key={sub.id} className="menu-subsection">
              <div className="menu-subsection-title">
                {sub.label}
              </div>

              {sub.items?.map((opcion) => (
                <Link
                  key={opcion.id}
                  to={opcion.url!}
                  className="menu-item"
                >
                  {opcion.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
      ))}
    </aside>
  );
};

export default MenuSidebar;
