import { useSelector } from "react-redux";
import type { RootState } from "../store/store";
import ColumnList from "./ColumnList";

const Board = () => {
  const { columns } = useSelector((state: RootState) => state.board);

  console.log(columns);

  return (
    <div className="flex gap-4 flex-wrap">
      {columns.map((column) => (
        <ColumnList column={column} key={column.id} />
      ))}
    </div>
  );
};

export default Board;
