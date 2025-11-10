import React, { useState } from "react";

function Home() {
  const [count, setCount] = useState(0);
  const [subscribed, setSubscribed] = useState(false);

  return (
    <div>
      <h2>Like & Subscribe App</h2>

      <p>Number of Likes: {count}</p>

      <button onClick={() => setCount(count + 1)}>LIKE</button><br/><br/>
      <button onClick={() => setCount(count > 0 ? count - 1 : 0)}>UNLIKE</button><br/><br/>

      <button onClick={() => setSubscribed(!subscribed)}>
        {subscribed ? "UNSUBSCRIBE" : "SUBSCRIBE"}
      </button>
    </div>
  );
}

export default Home;
