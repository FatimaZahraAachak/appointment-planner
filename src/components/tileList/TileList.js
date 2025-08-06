import React from "react";
import { Tile } from "../tile/Tile";
import './TileList.css'
export const TileList = ({ data }) => {
  return (
    <div className="tile-list">
      {data.map((item, index) => {
        const { name, ...rest } = item;
        return <Tile index={index} name={name} description={rest} />
      })}

    </div>
  );
};
