import '../style/home.css';

function Home() {
  return (
    <main className="home-page">

      <section className="home-hero max-w-375 mx-auto px-8">

        <div className="home-hero-content">

          <p className="home-eyebrow">
            Aboneliklerini daha kolay yönet
          </p>

          <h1 className="home-title">
            Tüm aboneliklerin
            <span className="home-title-accent">
              {" "}tek bir yerde.
            </span>
          </h1>

          <p className="home-description">
            Dijital aboneliklerini takip et, aylık harcamalarını görüntüle
            ve kullandığın servisleri kolayca yönet.
          </p>

          <div className="home-actions">

            <button
              type="button"
              className="btn btn-primary home-primary-button"
            >
              Hemen Başla
            </button>

            <button
              type="button"
              className="btn btn-secondary home-secondary-button"
            >
              Giriş Yap
            </button>

          </div>

        </div>


        <div className="home-preview">

          <div className="home-preview-card card">

            <div className="home-preview-header">

              <div>
                <p className="home-preview-title">
                  Aylık Harcama
                </p>

                <p className="home-preview-description">
                  Abonelik özeti
                </p>
              </div>

              <span className="home-preview-total">
                ₺1.335,77
              </span>

            </div>


            <div className="home-preview-chart">

              <div className="preview-bar preview-bar-1"></div>
              <div className="preview-bar preview-bar-2"></div>
              <div className="preview-bar preview-bar-3"></div>
              <div className="preview-bar preview-bar-4"></div>
              <div className="preview-bar preview-bar-5"></div>

            </div>


            <div className="home-preview-list">

              <div className="home-preview-item">
                <span>Spotify</span>
                <strong>₺99,00</strong>
              </div>

              <div className="home-preview-item">
                <span>Netflix</span>
                <strong>₺189,99</strong>
              </div>

              <div className="home-preview-item">
                <span>Disney+</span>
                <strong>₺449,90</strong>
              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  )
}

export default Home