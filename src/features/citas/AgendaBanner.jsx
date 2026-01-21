import banner from "../../assets/images/banner-cliente.png";

function AgendaBanner() {
  return (
    <section className="position-relative">
      <img
        src={banner}
        alt="Agenda tu cita"
        className="w-100"
        style={{ height: "300px", objectFit: "cover" }}
      />
      <div className="position-absolute top-50 start-50 translate-middle text-white text-center p-4 rounded bg-dark bg-opacity-50">
        <h1 className="fw-bold fs-4 fs-md-2">
          Tu tiempo vale: agenda desde cualquier lugar y recibe atención prioritaria
        </h1>
      </div>
    </section>
  );
}

export default AgendaBanner;
