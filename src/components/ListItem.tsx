import React from "react";
import { MdDelete } from "react-icons/md";

import RippleButton from "@/components/RippleButton";
import getFavIcon from "@/utils/favicon";

export type ListItemProps = {
  site: URL;
  remove: () => void;
};
const ListItem: React.FC<ListItemProps> = ({ site, remove }: ListItemProps) => {
  return (
    <li className="list-row hover:bg-base-300 transition-all rounded-none">
      <div>
        <img
          className="size-10 rounded-box"
          alt={site.hostname}
          src={getFavIcon(site.origin)}
          onError={({ currentTarget }) => (currentTarget.src = "/broken.png")}
        />
      </div>
      <div>
        <div>{site.origin}</div>
        <a
          className="link link-primary"
          href={site.href}
          children={site.hostname}
          target="_blank"
        />
      </div>
      <RippleButton
        className="btn btn-square btn-ghost bg-error"
        onClick={() => {
          remove();
        }}
      >
        <MdDelete size={24} className="text-error-content" />
      </RippleButton>
    </li>
  );
};
export default ListItem;
