import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store/store";
import { addColumn } from "../store/slices/boardSlice";

type ColumnForm = {
  title: string;
};

const AddColumnForm = () => {
  const { register, handleSubmit, reset } = useForm<ColumnForm>();

  const dispatch = useDispatch<AppDispatch>();

  const onSubmit = (data: ColumnForm) => {
    dispatch(addColumn(data.title));
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2">
      <input
        {...register("title")}
        type="text"
        placeholder="New column"
        className="border rounded px-2 py-1"
      />

      <button
        type="submit"
        className="px-3 py-1 bg-green-500 text-white rounded"
      >
        Add column
      </button>
    </form>
  );
};

export default AddColumnForm;
