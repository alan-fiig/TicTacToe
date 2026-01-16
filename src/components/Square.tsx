export const Square = ({
  children,
  isSelected,
  updateBoard,
  index,
}: {
  children: React.ReactNode;
  isSelected?: boolean;
  updateBoard?: (index: number) => void;
  index?: number;
}) => {
  const className = `cell ${isSelected ? "is-selected" : ""}`;

  const handleCLick = () => {
    if (updateBoard && index !== undefined) {
      updateBoard(index);
    }
  };

  return (
    <div onClick={handleCLick} className={className}>
      {children}
    </div>
  );
};
