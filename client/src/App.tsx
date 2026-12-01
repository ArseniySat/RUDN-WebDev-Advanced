import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchCards, deleteCard } from "./api/cards";
import { BoardHeader } from "./components/BoardHeader/BoardHeader";
import { BoardColumn } from "./components/BoardColumn/BoardColumn";
import { NewCardForm } from "./components/NewCardForm/NewCardForm";
import { useBoardFiltersStore } from "./store/boardFilters";
import styles from "./App.module.css";

function App() {
  const queryClient = useQueryClient();
  const hideDone = useBoardFiltersStore((state) => state.hideDone);

  const { data: cards = [], isLoading, isError } = useQuery({
    queryKey: ["cards", { hideDone }],
    queryFn: () => fetchCards(hideDone),
  });

  const { mutate: deleteCardMutate } = useMutation({
    mutationFn: deleteCard,
    onSuccess: () => {
      return queryClient.invalidateQueries({ queryKey: ["cards", { hideDone }] });
    },
  });

  return (
    <div className={styles.app}>
      <BoardHeader />
      <main className={styles.board}>
        <NewCardForm />
        <div className={styles.columns}>
          {isLoading ? (
            <p>Загрузка…</p>
          ) : isError ? (
            <p>Не удалось загрузить карточки.</p>
          ) : (
            <BoardColumn cards={cards} onDeleteCard={deleteCardMutate} />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
