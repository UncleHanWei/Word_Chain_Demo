function GameTopic(props) {
  const topic = props.topic

  return (
    <div className="game-topic bg-secondary d-flex align-items-center justify-content-center">
      <span className="">{topic}</span>
    </div>
  );
}

export default GameTopic;
