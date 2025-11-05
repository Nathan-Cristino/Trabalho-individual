

export const ComponenteDeFoto = (props) => {
  return(
    <div style={{display: "flex", flexDirection: "column", border: "1px solid black"}}>
      <div>
        <img src={props.fotoPlanoAzul} width="5%" />
      </div>
    </div>
  )
}