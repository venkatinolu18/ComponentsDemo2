function Greet(props){
  return(
    <div>
      <h1 className="text-center text-success">This is Greet 1 Component</h1>
      <h2 className="text-center">{props.message}</h2>
    </div>
  )
}

export default Greet;