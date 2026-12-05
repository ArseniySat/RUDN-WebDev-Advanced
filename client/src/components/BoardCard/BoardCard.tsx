import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toggleDoneCard } from "../../api/cards";
import styles from "./BoardCard.module.css";

type BoardCardProps = {
  id: string;
  title: string;
  isDone: boolean;
  onDelete: (id: string) => void;
};

export function BoardCard({ id, title, isDone, onDelete }: BoardCardProps) {
  const queryClient = useQueryClient();

  const { mutate: toggleDone, isPending: toggling, error } = useMutation({
    mutationFn: (newDone: boolean) => toggleDoneCard(id, newDone),
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: ["cards"] });
    },
  });

  return (
    <div className={isDone ? styles.isDone : styles.card}>
      <span className={styles.title}>{title}</span>
      <div className={styles.actions}>
        <button
          className={styles.toggleButton}
          onClick={() => toggleDone(!isDone)}
          disabled={toggling}
          type="button"
          aria-label={isDone ? "Снять отметку" : "Отметить выполненной"}
        >
          {isDone ? "✓" : "○"}
        </button>
        <button
          className={styles.deleteButton}
          onClick={() => onDelete(id)}
          type="button"
          aria-label="Удалить карточку"
        >
          ✕
        </button>
      </div>
      {error && (
        <p className={styles.error} role="alert">
          {error instanceof Error ? error.message : "Ошибка при обновлении"}
        </p>
      )}
    </div>
  );
}
