/**
 * Sección de formulario de comentarios
 * Permite que el usuario envíe sugerencias o inquietudes
 */

function CommentsSection() {
  return (
    <section className="py-5 bg-white">
      <div className="container">
        <h2 className="text-center mb-4">
          <span className="border-bottom border-3 border-warning pb-2 d-inline-block">
            Tus Comentarios
          </span>
        </h2>

        <p className="text-center mb-4 fs-5">
          Valoramos tu opinión. Déjanos tus sugerencias, inquietudes o experiencias.
        </p>

        <form>
          <div className="mb-3">
            <label className="form-label">Nombre:</label>
            <input type="text" className="form-control" required />
          </div>

          <div className="mb-3">
            <label className="form-label">Comentario:</label>
            <textarea className="form-control" rows="4" required></textarea>
          </div>

          <button type="submit" className="btn btn-warning">
            Enviar Comentario
          </button>
        </form>
      </div>
    </section>
  );
}

export default CommentsSection;
