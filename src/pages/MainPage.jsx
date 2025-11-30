import "../styles/Mainpage.css";

function MainPage() {
  return (
    <main className="mainpage-container">
      <section className="site-description">
        <h2>Welcome to The Bard's Chronicle</h2>
        <p>
          Browse through our selection of characters, adventures and stories.
          Everything is retold through the experiences of the players.
        </p>
      </section>
      <section className="content-section">
        <h2>Browse Through Content</h2>
        <div className="article-div">
          <article>
            <h3>Stories</h3>
            <div>
              <button>{"<"}</button>
              <img src="*" alt="*" />
              <button>{">"}</button>
            </div>
          </article>
          <article>
            <h3>Characters</h3>
            <div>
              <button>{"<"}</button>
              <img src="*" alt="*" />
              <button>{">"}</button>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default MainPage;
