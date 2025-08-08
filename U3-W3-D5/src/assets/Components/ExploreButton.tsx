interface Props {
  label: string;
}

const ExploreButton = ({ label }: Props) => {
  return (
    <button className="explore-btn">
      {label} <span>›</span>
    </button>
  );
};

export default ExploreButton;
