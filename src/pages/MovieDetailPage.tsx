import { useParams } from "react-router-dom";

export function MovieDetailPage() {
  const { id } = useParams();

  return (
    <div>
      Movie ID: {id}
    </div>
  );
}