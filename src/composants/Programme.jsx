function Programme({ titre, duree, description }) {
  return (
    <article className="carte">
      <h3>{titre}</h3>
      <span className="duree">Durée : {duree}</span>
      <p>{description}</p>
    </article>
  );
}

export default Programme;